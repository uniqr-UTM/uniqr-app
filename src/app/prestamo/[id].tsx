import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { FotosEvidencia } from '@/components/fotos';
import { Fact, Group, Steps } from '@/components/group';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { PRESTAMOS } from '@/data/mock';
import { useApp } from '@/state/app-state';
import { spacing } from '@/theme';

export default function DetallePrestamo() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { reporteDe, esAdeudo, adeudoCerrado } = useApp();
  const p = PRESTAMOS.find((x) => x.id === id);

  if (!p) {
    return (
      <Screen>
        <Notice tone="error" title="No encontramos este préstamo" text="Puede que el enlace esté incompleto. Búscalo en tu historial.">
          <Button variant="secondary" title="Ir a Historial" onPress={() => router.navigate('/historial')} style={{ alignSelf: 'flex-start' }} />
        </Notice>
      </Screen>
    );
  }

  const reporte = reporteDe(p.id);
  const adeudo = esAdeudo(p.id);

  return (
    <Screen>
      <View style={{ gap: spacing.xs }}>
        <ThemedText variant="title">{p.material}</ThemedText>
        <ThemedText variant="small">{p.area}</ThemedText>
      </View>

      {adeudo ? <Notice tone="error" title="Adeudo pendiente" text={`Estado registrado al devolver: ${p.estadoDevolucion?.toLowerCase()}. Acude al ${p.area} para reponer el material o aclararlo.`} /> : null}
      {p.estado === 'danado' && adeudoCerrado ? <Notice tone="success" text="El adeudo de este préstamo ya está cerrado." /> : null}
      {p.estado === 'vence-hoy' ? <Notice tone="warning" title="Vence hoy" text={`Devuélvelo antes de las 14:00. Lugar: ${p.area}.`} /> : null}
      {p.estado === 'activo' ? <Notice tone="neutral" title="Por devolver" text={`Tienes hasta el ${p.vence}.`} /> : null}
      {p.estado === 'ok' ? <Notice tone="success" title="Devuelto en buen estado" text="No tienes nada pendiente con este préstamo." /> : null}
      {reporte ? (
        <Notice tone="review" title={`Reporte ${reporte.folio}: ${reporte.estado.toLowerCase()}`} text="El registro no cambia hasta que el área responda.">
          <Button variant="secondary" title="Ver mi reporte" onPress={() => router.push({ pathname: '/reporte/[folio]', params: { folio: reporte.folio } })} style={{ alignSelf: 'flex-start' }} />
        </Notice>
      ) : null}

      {adeudo ? (
        <Group title="Qué puedes hacer">
          <Steps items={['Lleva tu credencial física.', `Acude al ${p.area}, de 9:00 a 14:00.`, 'Pide que cierren el adeudo y compruébalo aquí.']} />
        </Group>
      ) : !p.devuelto ? (
        <Group title="Cómo devolverlo">
          <Steps items={[`Regrésalo donde lo pediste (${p.area}), con tu credencial.`, 'Espera a que el encargado registre el estado.', 'Comprueba aquí que aparece como devuelto.']} />
        </Group>
      ) : null}

      <FotosEvidencia p={p} />

      <Group title="Datos del registro">
        <Fact label="Prestado" value={p.prestado} />
        {p.vence && !p.devuelto ? <Fact label="Vence" value={p.vence} /> : null}
        {p.devuelto ? <Fact label="Devuelto" value={p.devuelto} /> : null}
        <Fact label="Estado al entregar" value={p.estadoEntrega} />
        {p.estadoDevolucion ? <Fact label="Estado al devolver" value={p.estadoDevolucion} /> : null}
        <Fact label="Lo registró" value={p.registro} />
        <Fact label="Folio" value={p.folio} />
      </Group>

      {!reporte ? (
        <Button
          variant={adeudo ? 'primary' : 'secondary'}
          title="Reportar un error en este registro"
          onPress={() => router.push({ pathname: '/reportar', params: { id: p.id } })}
        />
      ) : null}
    </Screen>
  );
}
