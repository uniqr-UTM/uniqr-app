import { Pressable, ScrollView, View } from 'react-native';

import { colors, radius, spacing, touch } from '@/theme';

import { ThemedText } from './themed-text';

/**
 * Selectores de día y hora para reemplazar los campos de texto libre (cambio pedido en la prueba de
 * usabilidad). Se eligen tocando, sin teclado, y funcionan igual en Android, iOS y navegador.
 */

const SEMANA = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const SEMANA_LARGA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MESES_LARGOS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

/** El escenario de la prueba ocurre siempre el lunes 30 de noviembre de 2026. */
const HOY = new Date(2026, 10, 30);

export type Dia = { id: string; corto: string; largo: string; semana: string; numero: number; mes: string; esHoy: boolean };

/** Los últimos `n` días, del más reciente al más antiguo. */
export function ultimosDias(n = 14): Dia[] {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(HOY);
    d.setDate(HOY.getDate() - i);
    const corto = `${SEMANA[d.getDay()]} ${d.getDate()} ${MESES[d.getMonth()]}`;
    return {
      id: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
      corto,
      largo: `${SEMANA_LARGA[d.getDay()]} ${d.getDate()} de ${MESES_LARGOS[d.getMonth()]}`,
      semana: i === 0 ? 'Hoy' : i === 1 ? 'Ayer' : SEMANA[d.getDay()],
      numero: d.getDate(),
      mes: MESES[d.getMonth()],
      esHoy: i === 0,
    };
  });
}

export const HORAS = Array.from({ length: 15 }, (_, i) => i + 7); // 7:00 a 21:00, horario de las áreas
export const MINUTOS = [0, 15, 30, 45];

export const textoHora = (h: number, m: number) => `${h}:${String(m).padStart(2, '0')}`;
export const textoFechaHora = (dia: Dia, h: number, m: number) => `${dia.largo}, ${textoHora(h, m)}`;

/** Fila deslizable de días; cada día es una tarjeta grande con el día de la semana y el número. */
export function SelectorDia({ label, dias, value, onChange, disabled }: {
  label: string; dias: Dia[]; value: string | null; onChange: (id: string) => void; disabled?: boolean;
}) {
  return (
    <View style={{ gap: spacing.sm }}>
      <ThemedText variant="strong">{label}</ThemedText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        accessibilityRole="radiogroup"
        accessibilityLabel={label}
        contentContainerStyle={{ gap: spacing.sm, paddingRight: spacing.lg }}
        style={{ marginRight: -spacing.lg }}>
        {dias.map((d) => {
          const sel = d.id === value;
          return (
            <Pressable
              key={d.id}
              accessibilityRole="radio"
              accessibilityLabel={d.esHoy ? `Hoy, ${d.corto}` : d.corto}
              accessibilityState={{ checked: sel, disabled }}
              aria-checked={sel}
              disabled={disabled}
              onPress={() => onChange(d.id)}
              style={({ pressed }) => ({
                width: 64, minHeight: 76, alignItems: 'center', justifyContent: 'center', gap: 2, borderRadius: radius.md, borderCurve: 'continuous',
                borderWidth: sel ? 2 : 1, borderColor: sel ? colors.primary : colors.control,
                backgroundColor: sel ? colors.primary : pressed ? colors.pressed : colors.surface,
              })}>
              <ThemedText variant="small" style={{ color: sel ? colors.onPrimary : colors.textSecondary }}>{d.semana}</ThemedText>
              <ThemedText variant="heading" style={{ color: sel ? colors.onPrimary : colors.text, fontVariant: ['tabular-nums'] }}>{String(d.numero)}</ThemedText>
              <ThemedText variant="small" style={{ color: sel ? colors.onPrimary : colors.textSecondary }}>{d.mes}</ThemedText>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

/** Rejilla de horas en punto y fila de minutos. */
export function SelectorHora({ label, hora, minuto, onHora, onMinuto, disabled }: {
  label: string; hora: number | null; minuto: number; onHora: (h: number) => void; onMinuto: (m: number) => void; disabled?: boolean;
}) {
  return (
    <View style={{ gap: spacing.sm }}>
      <ThemedText variant="strong">{label}</ThemedText>
      <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
        {HORAS.map((h) => (
          <Chip key={h} label={textoHora(h, 0)} sel={h === hora} disabled={disabled} onPress={() => onHora(h)} />
        ))}
      </View>
      <ThemedText variant="small">Minutos</ThemedText>
      <View accessibilityRole="radiogroup" accessibilityLabel="Minutos" style={{ flexDirection: 'row', gap: spacing.sm }}>
        {MINUTOS.map((m) => (
          <Chip key={m} label={m ? `:${m}` : 'En punto'} a11y={m ? `${m} minutos` : 'En punto'} sel={m === minuto} disabled={disabled} onPress={() => onMinuto(m)} grow />
        ))}
      </View>
    </View>
  );
}

function Chip({ label, a11y, sel, onPress, disabled, grow }: { label: string; a11y?: string; sel: boolean; onPress: () => void; disabled?: boolean; grow?: boolean }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={a11y ?? label}
      accessibilityState={{ checked: sel, disabled }}
      aria-checked={sel}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minWidth: 64, minHeight: touch, flexGrow: grow ? 1 : 0, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.md,
        borderRadius: radius.sm, borderWidth: sel ? 2 : 1, borderColor: sel ? colors.primary : colors.control,
        backgroundColor: sel ? colors.primary : pressed ? colors.pressed : colors.surface,
      })}>
      <ThemedText variant="smallStrong" style={{ color: sel ? colors.onPrimary : colors.text, fontVariant: ['tabular-nums'] }}>{label}</ThemedText>
    </Pressable>
  );
}
