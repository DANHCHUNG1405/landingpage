/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_URL: string;
  readonly VITE_REQUEST_TOKEN: string;
  readonly VITE_REQUEST_X_USER_TOKEN: string;
  readonly VITE_SOCKET_URL: string;
  readonly VITE_API_URL_LOGIN: string;
  // 👇 thêm biến khác nếu cần
  readonly VITE_APP_NAME?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
