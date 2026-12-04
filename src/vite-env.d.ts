/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Google AdSense publisher ID, e.g. ca-pub-1234567890123456 (ads stay off when unset). */
  readonly VITE_ADSENSE_CLIENT?: string;
  readonly VITE_ADSENSE_SLOT_HOME?: string;
  readonly VITE_ADSENSE_SLOT_CONTENT?: string;
}
