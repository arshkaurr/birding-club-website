/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SHEET_PUB_ID?: string;
  readonly VITE_SHEET_GID_EVENTS?: string;
  readonly VITE_SHEET_GID_HIGHLIGHTS?: string;
  readonly VITE_SHEET_GID_STATS?: string;
  readonly VITE_SHEET_GID_SIGHTINGS?: string;
  readonly VITE_USE_FIXTURES?: string;
  readonly VITE_FORMSPREE_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
