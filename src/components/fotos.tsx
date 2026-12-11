import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import type { Foto, Prestamo } from '@/data/mock';
import { colors, radius, spacing } from '@/theme';

import { ThemedText } from './themed-text';

export const MOMENTO: Record<Foto['momento'], string> = { prestamo: 'Al prestarlo', devolucion: 'Al devolverlo' };

/** Fotos que tomó el encargado al prestar y al devolver el material. Tocar una la amplía. */
export function FotosEvidencia({ p }: { p: Prestamo }) {
  if (!p.fotos?.length) return null;
  return (
    <View style={{ gap: spacing.sm }}>
      <ThemedText variant="heading">Fotos del material</ThemedText>
      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        {p.fotos.map((f) => (
          <Pressable
            key={f.momento}
            accessibilityRole="button"
            accessibilityLabel={`Ver foto ${MOMENTO[f.momento].toLowerCase()}, ${f.fecha}: ${f.descripcion}`}
            onPress={() => router.push({ pathname: '/foto', params: { id: p.id, momento: f.momento } })}
            style={({ pressed }) => ({ flex: 1, maxWidth: '50%', gap: spacing.xs, opacity: pressed ? 0.7 : 1 })}>
            <Image
              source={f.src}
              contentFit="cover"
              accessible={false}
              style={{ width: '100%', aspectRatio: 4 / 3, borderRadius: radius.md, backgroundColor: colors.disabled }}
            />
            <ThemedText variant="smallStrong">{MOMENTO[f.momento]}</ThemedText>
            <ThemedText variant="small">{f.fecha}</ThemedText>
          </Pressable>
        ))}
      </View>
      <ThemedText variant="small">Las tomó el encargado al registrar el préstamo y la devolución. Toca una foto para ampliarla.</ThemedText>
    </View>
  );
}
