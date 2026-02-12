declare module '@capacitor/cli' {
  export interface CapacitorConfig {
    appId: string;
    appName: string;
    webDir: string;
    bundledWebRuntime?: boolean;
    server?: {
      url?: string;
      cleartext?: boolean;
      iosScheme?: string;
    };
  }
}

declare module '@capacitor/preferences' {
  export const Preferences: {
    get(options: { key: string }): Promise<{ value: string | null }>;
    set(options: { key: string; value: string }): Promise<void>;
  };
}

declare module '@capacitor/clipboard' {
  export const Clipboard: {
    write(options: { string: string }): Promise<void>;
  };
}
