/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string;
  readonly VITE_MONGODB_DATA_API_KEY: string;
  readonly VITE_MONGODB_APP_ID: string;
  readonly VITE_MONGODB_CLUSTER: string;
  readonly VITE_MONGODB_DATABASE: string;
  readonly VITE_MONGODB_COLLECTION: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
