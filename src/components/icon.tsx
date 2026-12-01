import { SymbolView, type SymbolViewProps } from 'expo-symbols';

const names = {
  home: { ios: 'house', android: 'home', web: 'home' },
  history: { ios: 'clock.arrow.circlepath', android: 'history', web: 'history' },
  progress: { ios: 'chart.line.uptrend.xyaxis', android: 'trending_up', web: 'trending_up' },
  tasks: { ios: 'checklist', android: 'checklist', web: 'checklist' },
  person: { ios: 'person', android: 'person', web: 'person' },
  clock: { ios: 'clock', android: 'schedule', web: 'schedule' },
  warning: { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' },
  error: { ios: 'exclamationmark.circle', android: 'error', web: 'error' },
  check: { ios: 'checkmark.circle', android: 'check_circle', web: 'check_circle' },
  review: { ios: 'hourglass', android: 'hourglass_top', web: 'hourglass_top' },
  chevron: { ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' },
  search: { ios: 'magnifyingglass', android: 'search', web: 'search' },
  clear: { ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' },
  info: { ios: 'info.circle', android: 'info', web: 'info' },
  offline: { ios: 'wifi.slash', android: 'wifi_off', web: 'wifi_off' },
} as const satisfies Record<string, SymbolViewProps['name']>;

export type IconName = keyof typeof names;

/** Decorativo: el texto que acompaña al icono siempre lleva el significado. */
export function Icon({ name, color, size = 22 }: { name: IconName; color: string; size?: number }) {
  return (
    <SymbolView
      name={names[name]}
      tintColor={color}
      size={size}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    />
  );
}
