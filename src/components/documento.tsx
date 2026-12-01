import { Stack } from 'expo-router';
import { View } from 'react-native';

import type { Documento as Doc } from '@/data/mock';
import { spacing } from '@/theme';

import { Group, Row, Steps } from './group';
import { Notice } from './notice';
import { Screen } from './screen';
import { ThemedText } from './themed-text';

export function Documento({ doc }: { doc?: Doc }) {
  return (
    <Screen>
      <Stack.Screen options={{ title: doc ? 'Ayuda' : 'No encontrado' }} />
      {doc ? (
        <>
          <View style={{ gap: spacing.sm }}>
            <ThemedText variant="title">{doc.titulo}</ThemedText>
            <ThemedText>{doc.intro}</ThemedText>
          </View>
          {doc.pasos ? <Group title="Paso a paso"><Steps items={doc.pasos} /></Group> : null}
          {doc.puntos ? <Group>{doc.puntos.map((p) => <Row key={p.t} title={p.t} subtitle={p.d} />)}</Group> : null}
          {doc.nota ? <Notice tone="info" text={doc.nota} /> : null}
        </>
      ) : (
        <ThemedText>No encontramos esta página. Regresa con la flecha de arriba.</ThemedText>
      )}
    </Screen>
  );
}
