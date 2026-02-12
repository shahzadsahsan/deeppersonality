"use client";

async function withCapacitorHaptics(
  callback: (haptics: {
    impact: (options: { style: 'LIGHT' | 'MEDIUM' | 'HEAVY' }) => Promise<void>;
    notification: (options: { type: 'SUCCESS' | 'WARNING' | 'ERROR' }) => Promise<void>;
  }) => Promise<void>
) {
  try {
    const module = await import('@capacitor/core');
    const haptics = ((module as any)?.Capacitor?.Plugins as any)?.Haptics;
    if (haptics) {
      await callback(haptics);
      return true;
    }
  } catch {
    // no-op
  }
  return false;
}

export async function hapticSelection() {
  const usedCapacitor = await withCapacitorHaptics((haptics) =>
    haptics.impact({ style: 'LIGHT' })
  );
  if (!usedCapacitor && typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate(10);
  }
}

export async function hapticSuccess() {
  const usedCapacitor = await withCapacitorHaptics((haptics) =>
    haptics.notification({ type: 'SUCCESS' })
  );
  if (!usedCapacitor && typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate([12, 24, 12]);
  }
}
