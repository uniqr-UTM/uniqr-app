import { router } from 'expo-router';

import type { Prestamo } from '@/data/mock';
import { useApp } from '@/state/app-state';

import { Badge, type Tone } from './badge';
import { Row } from './group';

export function PrestamoRow({ p }: { p: Prestamo }) {
  const { reporteDe, adeudoCerrado } = useApp();
  const r = reporteDe(p.id);
  const cerrado = p.estado === 'danado' && adeudoCerrado;
  const tono: Tone = p.estado === 'vence-hoy' ? 'warning' : p.estado === 'activo' ? 'neutral' : p.estado === 'danado' && !cerrado ? 'error' : 'success';
  const etiqueta = cerrado ? 'Adeudo cerrado' : p.etiqueta;
  return (
    <Row
      title={p.material}
      subtitle={p.area}
      label={`${p.material}, ${p.area}, ${etiqueta}${r ? `, reporte ${r.estado.toLowerCase()}` : ''}`}
      onPress={() => router.push({ pathname: '/prestamo/[id]', params: { id: p.id } })}>
      <Badge tone={tono} label={etiqueta} />
      {r ? <Badge tone="review" label={`Reporte ${r.estado.toLowerCase()}`} /> : null}
    </Row>
  );
}
