import { router } from 'expo-router';
import { View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { confirmar } from '@/components/confirm';
import { Group, Row } from '@/components/group';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { ADEUDO_PRESTAMO_ID, AREAS_CONSTANCIA, GUIAS, PRESTAMOS } from '@/data/mock';
import { useApp } from '@/state/app-state';
import { spacing } from '@/theme';

export default function Tramites() {
  const { tieneAdeudo, constancia, solicitarConstancia, cancelarConstancia, sinConexion } = useApp();
  const adeudo = PRESTAMOS.find((p) => p.id === ADEUDO_PRESTAMO_ID)!;
  const motivo = tieneAdeudo
    ? `Podrás solicitarla cuando cierres el adeudo del ${adeudo.area}.`
    : sinConexion
      ? 'Necesitas conexión para solicitarla.'
      : null;

  return (
    <Screen live>
      <View style={{ gap: spacing.md }}>
        <Group title="Constancia de no adeudo" footer={tieneAdeudo ? 'Te falta 1 de 4 áreas.' : 'Las 4 áreas están sin adeudo.'}>
          {AREAS_CONSTANCIA.map((area) => {
            const debe = tieneAdeudo && area === adeudo.area;
            return (
              <Row
                key={area}
                title={area}
                subtitle={debe ? `${adeudo.material}. Toca para ver qué hacer` : undefined}
                onPress={debe ? () => router.push({ pathname: '/prestamo/[id]', params: { id: adeudo.id } }) : undefined}>
                <Badge tone={debe ? 'error' : 'success'} label={debe ? '1 adeudo pendiente' : 'Sin adeudo'} />
              </Row>
            );
          })}
        </Group>
        {constancia ? (
          <Notice tone="success" title="Constancia solicitada" text={`Folio ${constancia}. Recógela en Servicios Escolares con tu credencial.`}>
            <Button
              variant="text"
              title="Cancelar solicitud"
              style={{ alignSelf: 'flex-start', paddingHorizontal: 0 }}
              onPress={() => confirmar({ titulo: '¿Cancelar la solicitud?', texto: 'Podrás volver a solicitarla después.', si: 'Cancelar solicitud', no: 'Conservarla', onSi: cancelarConstancia })}
            />
          </Notice>
        ) : (
          <>
            <Button title="Solicitar constancia" disabled={!!motivo} accessibilityHint={motivo ?? undefined} onPress={solicitarConstancia} />
            {motivo ? <ThemedText variant="small">{motivo}</ThemedText> : null}
          </>
        )}
      </View>

      <Group title="¿Qué necesito?">
        {Object.entries(GUIAS).map(([slug, g]) => (
          <Row key={slug} title={g.titulo} onPress={() => router.push({ pathname: '/guia/[slug]', params: { slug } })} />
        ))}
      </Group>
    </Screen>
  );
}
