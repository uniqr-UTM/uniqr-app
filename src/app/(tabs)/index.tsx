import { router } from 'expo-router';

import { Badge } from '@/components/badge';
import { Group, Row } from '@/components/group';
import { Notice } from '@/components/notice';
import { PrestamoRow } from '@/components/prestamo-row';
import { ProgressRow } from '@/components/progress-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { ADEUDO_PRESTAMO_ID, PRESTAMOS, PROGRESO, TEST_USER } from '@/data/mock';
import { useApp } from '@/state/app-state';

export default function Inicio() {
  const { tieneAdeudo, reporteDe, constancia } = useApp();
  const abrir = (id: string) => router.push({ pathname: '/prestamo/[id]', params: { id } });
  const porVencer = PRESTAMOS.filter((p) => p.estado === 'vence-hoy');
  const activos = PRESTAMOS.filter((p) => !p.devuelto);
  const adeudo = PRESTAMOS.find((p) => p.id === ADEUDO_PRESTAMO_ID)!;
  const enRevision = reporteDe(adeudo.id);

  return (
    <Screen live>
      <ThemedText variant="heading">{`Hola, ${TEST_USER.nombre}`}</ThemedText>

      {porVencer.length || tieneAdeudo ? (
        <Group title="Necesita tu atención">
          {porVencer.map((p) => (
            <Row key={p.id} title={p.material} subtitle={`Devuélvelo antes de las 14:00 · ${p.area}`} onPress={() => abrir(p.id)}>
              <Badge tone="warning" label="Vence hoy" />
            </Row>
          ))}
          {tieneAdeudo ? (
            <Row key="adeudo" title={`Adeudo: ${adeudo.material}`} subtitle={adeudo.area} onPress={() => abrir(adeudo.id)}>
              <Badge tone="error" label="Adeudo pendiente" />
              {enRevision ? <Badge tone="review" label={`Reporte ${enRevision.estado.toLowerCase()}`} /> : null}
            </Row>
          ) : null}
        </Group>
      ) : (
        <Notice tone="success" text="No tienes nada pendiente." />
      )}

      <Group title="Tus préstamos" action={{ label: 'Ver historial', onPress: () => router.navigate({ pathname: '/historial', params: { vista: 'prestamos' } }) }}>
        {activos.map((p) => <PrestamoRow key={p.id} p={p} />)}
      </Group>

      <Group title="Tu avance" action={{ label: 'Ver progreso', onPress: () => router.navigate('/progreso') }}>
        {PROGRESO.filter((p) => p.meta).map((p) => <ProgressRow key={p.servicio} item={p} />)}
      </Group>

      <Group title="Trámites">
        <Row
          title="Constancia de no adeudo"
          subtitle={constancia ? `Solicitada. Folio ${constancia}` : tieneAdeudo ? 'Te falta cerrar 1 adeudo' : 'Ya puedes solicitarla'}
          onPress={() => router.navigate('/tramites')}
        />
      </Group>
    </Screen>
  );
}
