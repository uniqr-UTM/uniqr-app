import { router } from 'expo-router';

import { Group, Row, TextLink } from '@/components/group';
import { ProgressRow } from '@/components/progress-row';
import { Screen } from '@/components/screen';
import { ASISTENCIAS, PROGRESO } from '@/data/mock';

export default function ProgresoScreen() {
  return (
    <Screen live>
      <Group title="Este semestre">
        {PROGRESO.map((p) => <ProgressRow key={p.servicio} item={p} showNote />)}
      </Group>
      <Group title="Últimas asistencias" action={{ label: 'Ver todas', onPress: () => router.navigate({ pathname: '/historial', params: { vista: 'asistencias' } }) }}>
        {ASISTENCIAS.slice(0, 3).map((a) => <Row key={a.id} title={a.servicio} subtitle={`${a.fecha} · ${a.cuenta}`} />)}
      </Group>
      <TextLink label="¿Falta una asistencia? Repórtala" onPress={() => router.push('/reportar')} />
    </Screen>
  );
}
