import { useEffect, useRef, useState } from 'react';
import { Card, Badge, Button } from './ui';
import { Icon } from './icons';
import { AI_ASSISTANTS } from '../data/catalog';
import { askAssistant, aiConfigured, AI_SUGGESTIONS, type AiMessage } from '../lib/ai';
import { clsx } from '../lib/format';

export function AiTutor({ preset }: { preset?: { subject?: string; chapter?: string } }) {
  const [assistantId, setAssistantId] = useState('ca-tutor');
  const [messages, setMessages] = useState<AiMessage[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const assistant = AI_ASSISTANTS.find((a) => a.id === assistantId)!;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, busy]);

  useEffect(() => {
    if (preset?.subject) {
      setMessages([{ role: 'assistant', content: `Hi! I'm your ${assistant.name}. You're studying **${preset.subject}${preset.chapter ? ' · ' + preset.chapter : ''}**. Ask me anything, or try a suggestion below.` }]);
    }
  }, []);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next = [...messages, { role: 'user' as const, content: q }];
    setMessages(next);
    setInput('');
    setBusy(true);
    const reply = await askAssistant(assistantId, next);
    setMessages([...next, { role: 'assistant', content: reply }]);
    setBusy(false);
  }

  return (
    <div className="grid h-[calc(100vh-180px)] gap-4 lg:grid-cols-[300px_1fr]">
      {/* Assistant picker */}
      <div className="space-y-2 overflow-y-auto">
        <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">AI Assistants</div>
        {AI_ASSISTANTS.map((a) => (
          <button key={a.id} onClick={() => setAssistantId(a.id)} className={clsx('flex w-full items-start gap-2 rounded-xl border p-2.5 text-left transition', assistantId === a.id ? 'border-[var(--border-strong)] bg-[var(--accent-soft)]' : 'border-[var(--border-subtle)] hover:bg-white/5')}>
            <div className="mt-0.5 grid h-8 w-8 place-items-center rounded-lg" style={{ background: a.accent + '22', color: a.accent }}><Icon name={a.icon} size={16} /></div>
            <div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">{a.name}</div>
              <div className="text-[11px] text-[var(--text-muted)]">{a.description.slice(0, 42)}…</div>
            </div>
          </button>
        ))}
      </div>

      {/* Chat */}
      <Card className="flex flex-col p-0" hover={false}>
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] p-3">
          <div className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: assistant.accent + '22', color: assistant.accent }}><Icon name={assistant.icon} size={18} /></div>
            <div>
              <div className="text-sm font-bold text-[var(--text-primary)]">{assistant.name}</div>
              <div className="text-[11px] text-[var(--text-muted)]">{assistant.role}</div>
            </div>
          </div>
          <Badge tone={aiConfigured ? 'green' : 'gold'}>{aiConfigured ? 'LLM Live' : 'Demo Mode'}</Badge>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.length === 0 && (
            <div className="space-y-3">
              <div className="rounded-2xl rounded-tl-sm bg-white/5 p-3 text-sm text-[var(--text-secondary)]">
                Namaste! I'm your <b style={{ color: assistant.accent }}>{assistant.name}</b>. {assistant.description}. I always cite the applicable attempt, Finance Act & study-material edition. How can I help?
              </div>
              <div className="flex flex-wrap gap-2">
                {(AI_SUGGESTIONS[assistantId] ?? []).map((s) => (
                  <button key={s} onClick={() => send(s)} className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)]">{s}</button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div key={i} className={clsx('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}>
              <div className={clsx('max-w-[85%] whitespace-pre-wrap rounded-2xl p-3 text-sm', m.role === 'user' ? 'rounded-tr-sm bg-[var(--accent)] text-[#0b1220]' : 'rounded-tl-sm bg-white/5 text-[var(--text-secondary)]')}>
                {m.content}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex justify-start">
              <div className="flex gap-1 rounded-2xl rounded-tl-sm bg-white/5 p-3">
                <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--text-muted)]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--text-muted)] [animation-delay:0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-[var(--text-muted)] [animation-delay:0.3s]" />
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-[var(--border-subtle)] p-3">
          <div className="flex gap-2">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send(input)} placeholder={`Ask ${assistant.name}…`} className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)]" />
            <Button onClick={() => send(input)} disabled={busy || !input.trim()}>Send</Button>
          </div>
          {!aiConfigured && (
            <div className="mt-2 text-[10px] text-[var(--text-muted)]">
              Running in demo mode (offline assistant). Set <code>VITE_AI_BASE_URL</code> + <code>VITE_AI_API_KEY</code> for full generative answers. Educational aid only — verify with ICAI material.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
