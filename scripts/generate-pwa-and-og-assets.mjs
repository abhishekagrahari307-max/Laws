import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

// Pure Node.js PNG generator (valid IHDR + IDAT + IEND with CRC32) — zero external dependencies.
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowStart = y * (stride + 1);
    raw[rowStart] = 0; // filter None
    rgba.copy(raw, rowStart + 1, y * stride, (y + 1) * stride);
  }

  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function setPixel(buf, w, h, x, y, r, g, b, a = 255) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix < 0 || iy < 0 || ix >= w || iy >= h) return;
  const idx = (iy * w + ix) * 4;
  if (a >= 255) {
    buf[idx] = r;
    buf[idx + 1] = g;
    buf[idx + 2] = b;
    buf[idx + 3] = 255;
  } else {
    const alpha = a / 255;
    buf[idx] = Math.round(buf[idx] * (1 - alpha) + r * alpha);
    buf[idx + 1] = Math.round(buf[idx + 1] * (1 - alpha) + g * alpha);
    buf[idx + 2] = Math.round(buf[idx + 2] * (1 - alpha) + b * alpha);
    buf[idx + 3] = 255;
  }
}

function drawLine(buf, w, h, x0, y0, x1, y1, thickness, r, g, b) {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2 + 1;
  const rad = thickness / 2;
  for (let s = 0; s <= steps; s++) {
    const cx = x0 + ((x1 - x0) * s) / steps;
    const cy = y0 + ((y1 - y0) * s) / steps;
    for (let dy = -Math.ceil(rad); dy <= Math.ceil(rad); dy++) {
      for (let dx = -Math.ceil(rad); dx <= Math.ceil(rad); dx++) {
        if (dx * dx + dy * dy <= rad * rad) {
          setPixel(buf, w, h, cx + dx, cy + dy, r, g, b);
        }
      }
    }
  }
}

function drawCircle(buf, w, h, cx, cy, radius, r, g, b) {
  const r2 = radius * radius;
  for (let dy = -Math.ceil(radius); dy <= Math.ceil(radius); dy++) {
    for (let dx = -Math.ceil(radius); dx <= Math.ceil(radius); dx++) {
      if (dx * dx + dy * dy <= r2) {
        setPixel(buf, w, h, cx + dx, cy + dy, r, g, b);
      }
    }
  }
}

function drawScaleEmblem(buf, w, h, cx, cy, scale, thick) {
  const teal = [45, 212, 191];
  const gold = [245, 158, 11];
  // Pillar + base
  drawLine(buf, w, h, cx, cy - 0.34 * scale, cx, cy + 0.34 * scale, thick, ...teal);
  drawLine(buf, w, h, cx - 0.18 * scale, cy + 0.34 * scale, cx + 0.18 * scale, cy + 0.34 * scale, thick, ...teal);
  // Crossbeam
  drawLine(buf, w, h, cx - 0.28 * scale, cy - 0.2 * scale, cx + 0.28 * scale, cy - 0.2 * scale, thick, ...teal);
  // Left pan
  const lx = cx - 0.24 * scale;
  const rx = cx + 0.24 * scale;
  const py = cy - 0.2 * scale;
  const panY = cy + 0.06 * scale;
  drawLine(buf, w, h, lx, py, lx - 0.1 * scale, panY, thick * 0.75, ...teal);
  drawLine(buf, w, h, lx, py, lx + 0.1 * scale, panY, thick * 0.75, ...teal);
  drawLine(buf, w, h, lx - 0.11 * scale, panY, lx + 0.11 * scale, panY, thick, ...gold);
  // Right pan
  drawLine(buf, w, h, rx, py, rx - 0.1 * scale, panY, thick * 0.75, ...teal);
  drawLine(buf, w, h, rx, py, rx + 0.1 * scale, panY, thick * 0.75, ...teal);
  drawLine(buf, w, h, rx - 0.11 * scale, panY, rx + 0.11 * scale, panY, thick, ...gold);
  // Crown gold dot
  drawCircle(buf, w, h, cx, cy - 0.35 * scale, thick * 1.15, ...gold);
}

function generateIcon(size, maskable = false) {
  const buf = Buffer.alloc(size * size * 4);
  const pad = maskable ? 0 : Math.round(size * 0.04);
  const cornerR = maskable ? 0 : Math.round(size * 0.2);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      // Rounded rect mask for non-maskable
      let inside = true;
      if (!maskable) {
        if (x < pad || y < pad || x >= size - pad || y >= size - pad) inside = false;
        else {
          const left = pad + cornerR;
          const right = size - pad - cornerR - 1;
          const top = pad + cornerR;
          const bottom = size - pad - cornerR - 1;
          if (x < left && y < top && (x - left) ** 2 + (y - top) ** 2 > cornerR ** 2) inside = false;
          if (x > right && y < top && (x - right) ** 2 + (y - top) ** 2 > cornerR ** 2) inside = false;
          if (x < left && y > bottom && (x - left) ** 2 + (y - bottom) ** 2 > cornerR ** 2) inside = false;
          if (x > right && y > bottom && (x - right) ** 2 + (y - bottom) ** 2 > cornerR ** 2) inside = false;
        }
      }
      if (!inside) {
        buf[idx + 3] = 0;
        continue;
      }
      // Deep obsidian-teal gradient background
      const t = (x + y) / (2 * size);
      buf[idx] = Math.round(7 + 12 * t);
      buf[idx + 1] = Math.round(13 + 28 * t);
      buf[idx + 2] = Math.round(25 + 38 * t);
      buf[idx + 3] = 255;
    }
  }

  const emblemScale = maskable ? size * 0.62 : size * 0.74;
  drawScaleEmblem(buf, size, size, size / 2, size / 2, emblemScale, Math.max(4, size * 0.045));
  return encodePng(size, size, buf);
}

// 5x7 bitmap font for crisp OG Banner headline
const FONT_5X7 = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01111', '10000', '10000', '10011', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  '0': ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  '4': ['10010', '10010', '10010', '11111', '00010', '00010', '00010'],
  '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
  '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
  '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

function drawBitmapText(buf, w, h, text, startX, startY, pxSize, r, g, b) {
  let cursorX = startX;
  for (const ch of text.toUpperCase()) {
    const glyph = FONT_5X7[ch] || FONT_5X7[' '];
    for (let gy = 0; gy < 7; gy++) {
      for (let gx = 0; gx < 5; gx++) {
        if (glyph[gy][gx] === '1') {
          for (let py = 0; py < pxSize; py++) {
            for (let px = 0; px < pxSize; px++) {
              setPixel(buf, w, h, cursorX + gx * pxSize + px, startY + gy * pxSize + py, r, g, b);
            }
          }
        }
      }
    }
    cursorX += 6 * pxSize;
  }
}

function generateOgImage() {
  const w = 1200;
  const h = 630;
  const buf = Buffer.alloc(w * h * 4);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const dx1 = (x - 220) / 420;
      const dy1 = (y - 315) / 340;
      const glow1 = Math.max(0, 1 - Math.sqrt(dx1 * dx1 + dy1 * dy1));
      const dx2 = (x - 980) / 450;
      const dy2 = (y - 160) / 360;
      const glow2 = Math.max(0, 1 - Math.sqrt(dx2 * dx2 + dy2 * dy2));

      buf[idx] = Math.min(255, Math.round(7 + glow1 * 14 + glow2 * 38));
      buf[idx + 1] = Math.min(255, Math.round(12 + glow1 * 52 + glow2 * 26));
      buf[idx + 2] = Math.min(255, Math.round(22 + glow1 * 58 + glow2 * 10));
      buf[idx + 3] = 255;
    }
  }

  // Subtle top & bottom accent borders
  drawLine(buf, w, h, 60, 48, 1140, 48, 4, 45, 212, 191);
  drawLine(buf, w, h, 60, 582, 1140, 582, 3, 245, 158, 11);

  // Left Legal Scale Emblem
  drawScaleEmblem(buf, w, h, 210, 315, 280, 12);

  // Right Typography
  drawBitmapText(buf, w, h, 'VIDHISANHITA 2.0', 410, 175, 10, 245, 242, 235);
  drawBitmapText(buf, w, h, 'INDIAN LAWS AND CITIZEN HUB', 410, 285, 6, 45, 212, 191);
  drawBitmapText(buf, w, h, '21 ACTS - 97+ SECTIONS - EN HI', 410, 365, 5, 245, 158, 11);
  drawBitmapText(buf, w, h, 'BNSS BNS BSA - RAILWAY - RTO', 410, 430, 5, 182, 194, 217);

  return encodePng(w, h, buf);
}

const iconsDir = path.resolve('public/icons');
fs.mkdirSync(iconsDir, { recursive: true });

fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), generateIcon(192, false));
fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), generateIcon(512, false));
fs.writeFileSync(path.join(iconsDir, 'icon-maskable-512.png'), generateIcon(512, true));
fs.writeFileSync(path.resolve('public/apple-touch-icon.png'), generateIcon(180, false));

console.log('Generated PWA PNG icons (192, 512, maskable-512, apple-180)');
