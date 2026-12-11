import { router, useLocalSearchParams, usePreventRemove } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { confirmar } from '@/components/confirm';
import { SelectorDia, SelectorHora, textoFechaHora, ultimosDias } from '@/components/fecha-hora';
import { Field } from '@/components/field';
import { Fact, Group } from '@/components/group';
import { Notice } from '@/components/notice';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { MOTIVOS_PRESTAMO, PRESTAMOS, PROGRESO } from '@/data/mock';
import { useApp } from '@/state/app-state';
import { colors, radius, spacing } from '@/theme';

const MAX = 300;
const MOTIVO_FECHA = 'La fecha o la hora no son correctas';
const DIAS = ultimosDias(14);

/** Con `id` reporta un préstamo; sin `id`, una asistencia que no aparece. */
export default function Reportar() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { enviarReporte, sinConexion, reporteDe } = useApp();
  const prestamo = PRESTAMOS.find((p) => p.id === id);
  const opciones = prestamo ? MOTIVOS_PRESTAMO : PROGRESO.map((p) => p.servicio);
  const [motivo, setMotivo] = useState<string | null>(null);
  const [detalle, setDetalle] = useState('');
  const [dia, setDia] = useState<string | null>(null);
  const [hora, setHora] = useState<number | null>(null);
  const [minuto, setMinuto] = useState(0);
  const [enviando, setEnviando] = useState(false);

  // Para una asistencia, o si la fecha de un préstamo está mal, se pide el día y la hora con selectores.
  const pideFecha = !prestamo || motivo === MOTIVO_FECHA;
  const diaSel = DIAS.find((d) => d.id === dia);
  const cuando = pideFecha && diaSel && hora !== null ? textoFechaHora(diaSel, hora, minuto) : undefined;

  const falta = !motivo
    ? prestamo ? 'Elige qué está mal para poder enviarlo.' : 'Elige el servicio para poder enviarlo.'
    : pideFecha && !dia ? 'Elige el día.'
      : pideFecha && hora === null ? 'Elige la hora.' : null;

  const sucio = !!motivo || detalle.length > 0 || !!dia || hora !== null;
  const permitirSalir = usePreventRemove(sucio, ({ repeat }) =>
    confirmar({ titulo: '¿Descartar el reporte?', texto: 'Se borrará lo que escribiste.', si: 'Descartar', no: 'Seguir editando', onSi: () => { setMotivo(null); setDetalle(''); setDia(null); setHora(null); repeat(); } }),
  );

  const enviar = async () => {
    if (falta || !motivo) return;
    setEnviando(true);
    const folio = await enviarReporte({
      prestamoId: prestamo?.id,
      asunto: prestamo ? `${prestamo.material}, ${prestamo.area}` : `Asistencia en ${motivo}`,
      motivo: prestamo ? motivo : 'No aparece mi asistencia',
      detalle: detalle.trim(),
      cuando,
    });
    permitirSalir();
    router.replace({ pathname: '/reporte/[folio]', params: { folio, nuevo: '1' } });
  };

  if (id && !enviando && reporteDe(id)) {
    return <Screen><Notice tone="review" text="Ya enviaste un reporte de este registro. Puedes verlo en Perfil, Mis reportes." /></Screen>;
  }

  return (
    <Screen>
      {prestamo ? (
        <Group title="Registro">
          <Fact label="Material" value={prestamo.material} />
          <Fact label="Área" value={prestamo.area} />
          <Fact label="Folio" value={prestamo.folio} />
        </Group>
      ) : null}

      <View style={{ gap: spacing.sm }}>
        <Group title={prestamo ? '¿Qué está mal?' : '¿Dónde falta tu asistencia?'}>
          {opciones.map((o) => {
            const sel = o === motivo;
            return (
              <Pressable
                key={o}
                accessibilityRole="radio"
                accessibilityState={{ checked: sel, disabled: enviando }}
                aria-checked={sel}
                disabled={enviando}
                onPress={() => setMotivo(o)}
                style={({ pressed }) => ({ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg, backgroundColor: sel ? colors.primarySoft : pressed ? colors.pressed : colors.surface })}>
                <View style={{ width: 22, height: 22, borderRadius: radius.full, borderWidth: 2, borderColor: sel ? colors.primary : colors.control, alignItems: 'center', justifyContent: 'center' }}>
                  {sel ? <View style={{ width: 10, height: 10, borderRadius: radius.full, backgroundColor: colors.primary }} /> : null}
                </View>
                <ThemedText style={{ flex: 1 }}>{o}</ThemedText>
              </Pressable>
            );
          })}
        </Group>
      </View>

      {pideFecha ? (
        <View style={{ gap: spacing.lg }}>
          <SelectorDia label={prestamo ? '¿Qué día fue en realidad?' : '¿Qué día fuiste?'} dias={DIAS} value={dia} onChange={setDia} disabled={enviando} />
          <SelectorHora label={prestamo ? '¿A qué hora fue?' : '¿A qué hora llegaste?'} hora={hora} minuto={minuto} onHora={setHora} onMinuto={setMinuto} disabled={enviando} />
          {cuando ? (
            <Notice tone="neutral" title={prestamo ? 'Fecha correcta' : 'Fuiste el'} text={cuando} />
          ) : null}
        </View>
      ) : null}

      <Field
        label={prestamo ? 'Cuéntanos qué pasó (opcional)' : '¿Algo más que debamos saber? (opcional)'}
        help={`${detalle.length} de ${MAX} caracteres`}
        value={detalle}
        onChangeText={setDetalle}
        maxLength={MAX}
        editable={!enviando}
        multiline
        style={{ minHeight: 96, textAlignVertical: 'top' }}
      />

      <Notice
        tone={sinConexion ? 'warning' : 'info'}
        icon={sinConexion ? 'offline' : undefined}
        text={sinConexion ? 'No hay conexión. Guardaremos tu reporte y se enviará cuando vuelva.' : 'El área revisará tu reporte. Mientras tanto, el registro no se borra y lo verás como «En revisión».'}
      />

      <View style={{ gap: spacing.sm }}>
        <Button title={sinConexion ? 'Guardar reporte' : 'Enviar reporte'} loadingTitle={sinConexion ? 'Guardando…' : 'Enviando…'} loading={enviando} disabled={!!falta} accessibilityHint={falta ?? undefined} onPress={enviar} />
        {falta ? <ThemedText variant="small" style={{ textAlign: 'center' }}>{falta}</ThemedText> : null}
        <Button variant="text" title="Cancelar" disabled={enviando} onPress={() => (router.canGoBack() ? router.back() : router.replace('/historial'))} />
      </View>
    </Screen>
  );
}
