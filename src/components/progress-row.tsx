import { View } from 'react-native';

import type { Progreso } from '@/data/mock';
import { colors, radius, spacing } from '@/theme';

import { ThemedText } from './themed-text';

export function ProgressRow({ item, showNote }: { item: Progreso; showNote?: boolean }) {
  const cuenta = item.meta ? `${item.valor} de ${item.meta} ${item.unidad}` : `${item.valor} ${item.unidad}`;
  return (
    <View
      accessible
      accessibilityLabel={`${item.servicio}: ${cuenta}. ${item.nota}`}
      style={{ padding: spacing.lg, gap: spacing.sm }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: spacing.sm }}>
        <ThemedText variant="strong">{item.servicio}</ThemedText>
        <ThemedText style={{ fontVariant: ['tabular-nums'] }}>{cuenta}</ThemedText>
      </View>
      {item.meta ? (
        <View style={{ height: 8, borderRadius: radius.full, backgroundColor: colors.disabled, overflow: 'hidden' }}>
          <View style={{ height: 8, width: `${(item.valor / item.meta) * 100}%`, backgroundColor: colors.primary }} />
        </View>
      ) : null}
      {showNote ? <ThemedText variant="small">{item.nota}</ThemedText> : null}
    </View>
  );
}
