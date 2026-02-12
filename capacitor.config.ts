import type { CapacitorConfig } from '@capacitor/cli';

const serverUrl = process.env.CAPACITOR_SERVER_URL;

const config: CapacitorConfig = {
  appId: 'com.deep.personality',
  appName: 'Deep Personality',
  webDir: 'out',
  bundledWebRuntime: false,
  ...(serverUrl
    ? {
        server: {
          url: serverUrl,
          cleartext: true,
          iosScheme: 'http',
        },
      }
    : {}),
};

export default config;
