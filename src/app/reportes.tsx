import { router } from 'expo-router';

import { Badge } from '@/components/badge';
import { Group, Row } from '@/components/group';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { useApp } from '@/state/app-state';

export default function Reportes() {
  const { reportes } = useApp();
  return (
    <Screen>
      {reportes.length ? (
        <Group>
          {reportes.map((r) => (
            <Row key={r.folio} title={r.asunto} subtitle={`${r.motivo}. Folio ${r.folio}`} onPress={() => router.push({ pathname: '/reporte/[folio]', params: { folio: r.folio } })}>
              <Badge tone="review" label={r.estado} />
            </Row>
          ))}
        </Group>
      ) : (
        <Notice tone="info" title="No has enviado reportes" text="Si un registro está mal, ábrelo en Historial y toca «Reportar un error en este registro»." />
      )}
    </Screen>
  );
}
