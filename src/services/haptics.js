// Phản hồi rung (Haptics) native trên iPhone qua Capacitor, an toàn khi chạy trên Web/iPad

import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { store } from './storage.js';

const isNative = Capacitor.isNativePlatform();

function enabled() {
  return isNative && store.settings.haptics;
}

export async function hapticTap() {
  if (!enabled()) return;
  try {
    await Haptics.impact({ style: ImpactStyle.Light });
  } catch {
    // Thiết bị không hỗ trợ Haptics
  }
}

export async function hapticSuccess() {
  if (!enabled()) return;
  try {
    await Haptics.notification({ type: NotificationType.Success });
  } catch {
    // Bỏ qua
  }
}

export async function hapticError() {
  if (!enabled()) return;
  try {
    await Haptics.notification({ type: NotificationType.Warning });
  } catch {
    // Bỏ qua
  }
}
