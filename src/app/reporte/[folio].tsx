import { router, Stack, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { confirmar } from '@/components/confirm';
import { Fact, Group, Steps } from '@/components/group';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { useApp } from '@/state/app-state';
import { spacing } from '@/theme';

export default function ReporteScreen() {
  const { folio, nuevo } = useLocalSearchParams<{ folio: string; nuevo?: string }>();
  const { reportes, retirarReporte, esAdeudo } = useApp();
  const r = reportes.find((x) => x.folio === folio);

  if (!r) {
    return (
      <Screen>
        <Notice tone="info" title="Este reporte ya no existe" text="Pudo haberse retirado." />
        <Button variant="secondary" title="Ir a Inicio" onPress={() => router.navigate('/')} />
      </Screen>
    );
  }

  const pendiente = r.estado === 'Pendiente de enviar';
  return (
    <Screen>
      <Stack.Screen options={{ title: nuevo ? (pendiente ? 'Reporte guardado' : 'Reporte enviado') : 'Reporte' }} />
      {pendiente ? (
        <Notice tone="warning" icon="offline" title="Pendiente de enviar" text="Guardamos tu reporte. Se enviará cuando vuelva la conexión." />
      ) : nuevo ? (
        <Notice tone="success" title="Recibimos tu reporte" text={`Tu folio es ${r.folio}.`} />
      ) : (
        <Notice tone="review" title="En revisión" text="El área todavía no responde." />
      )}

      <Group title="Tu reporte">
        <Fact label="Folio" value={r.folio} />
        <Fact label="Registro" value={r.asunto} />
        <Fact label="Motivo" value={r.motivo} />
        {r.cuando ? <Fact label={r.prestamoId ? 'Fecha correcta' : 'Cuándo fuiste'} value={r.cuando} /> : null}
        {r.detalle ? <Fact label="Lo que escribiste" value={r.detalle} /> : null}
        <Fact label="Estado" value={r.estado} />
      </Group>

      <Group title="Qué sigue">
        <Steps items={['El área revisa tu reporte.', 'Verás la respuesta en Perfil, Mis reportes.']} />
      </Group>

      <View style={{ gap: spacing.sm }}>
        {nuevo ? <Button title="Ver mis reportes" onPress={() => router.replace('/reportes')} /> : null}
        <Button
          variant="destructive"
          title="Retirar reporte"
          onPress={() =>
            confirmar({
              titulo: '¿Retirar el reporte?',
              texto: r.prestamoId && esAdeudo(r.prestamoId)
                ? 'El área dejará de revisarlo y el adeudo seguirá pendiente. Podrás enviar otro después.'
                : 'El área dejará de revisarlo. Podrás enviar otro después.',
              si: 'Retirar',
              no: 'Conservarlo',
              onSi: () => {
                if (router.canGoBack()) router.back();
                else router.replace('/reportes');
                retirarReporte(r.folio);
              },
            })
          }
        />
      </View>
    </Screen>
  );
}
