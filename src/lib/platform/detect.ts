export function isIOSNativeWebView(): boolean {
  if (typeof window === 'undefined') return false;

  const w = window as Window & {
    Capacitor?: {
      isNativePlatform?: () => boolean;
      getPlatform?: () => string;
    };
  };

  const capacitorNative = w.Capacitor?.isNativePlatform?.() ?? false;
  const platform = w.Capacitor?.getPlatform?.();

  if (capacitorNative && platform === 'ios') return true;

  const ua = navigator.userAgent || '';
  const isiOS = /iPhone|iPad|iPod/i.test(ua);
  const isWKWebView = /AppleWebKit/i.test(ua) && !/Safari/i.test(ua);

  return isiOS && isWKWebView;
}
