import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { MOMENTO } from '@/components/fotos';
import { Fact, Group } from '@/components/group';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { PRESTAMOS, type Foto } from '@/data/mock';
import { colors, radius } from '@/theme';

/** Foto de evidencia ampliada, con los datos de cuándo y quién la tomó. */
export default function FotoScreen() {
  const { id, momento } = useLocalSearchParams<{ id: string; momento: Foto['momento'] }>();
  const p = PRESTAMOS.find((x) => x.id === id);
  const f = p?.fotos?.find((x) => x.momento === momento);

  if (!p || !f) {
    return <Screen><Notice tone="info" title="No encontramos esta foto" text="Vuelve al detalle del préstamo." /></Screen>;
  }

  return (
    <Screen>
      <Stack.Screen options={{ title: `${MOMENTO[f.momento]}: ${p.material}` }} />
      <View style={{ borderRadius: radius.md, borderCurve: 'continuous', overflow: 'hidden', backgroundColor: colors.text }}>
        <Image source={f.src} contentFit="contain" accessibilityLabel={f.descripcion} style={{ width: '100%', aspectRatio: 4 / 3 }} />
      </View>
      <Group>
        <Fact label="Momento" value={MOMENTO[f.momento]} />
        <Fact label="Fecha" value={f.fecha} />
        <Fact label="La tomó" value={p.registro} />
        <Fact label="Folio" value={p.folio} />
      </Group>
    </Screen>
  );
}
