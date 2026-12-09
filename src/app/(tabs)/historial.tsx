import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { Field } from '@/components/field';
import { Group, Row, TextLink } from '@/components/group';
import { Icon } from '@/components/icon';
import { Notice } from '@/components/notice';
import { PrestamoRow } from '@/components/prestamo-row';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { ADEUDO_PRESTAMO_ID, ASISTENCIAS, PRESTAMOS, type Grupo } from '@/data/mock';
import { useApp } from '@/state/app-state';
import { colors, radius, spacing, touch } from '@/theme';

const VISTAS = ['prestamos', 'asistencias', 'adeudos'] as const;
type Vista = (typeof VISTAS)[number];
const NOMBRE: Record<Vista, string> = { prestamos: 'Préstamos', asistencias: 'Asistencias', adeudos: 'Adeudos' };
const normal = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function Historial() {
  const { tieneAdeudo } = useApp();
  const params = useLocalSearchParams<{ vista?: string }>();
  const vista: Vista = VISTAS.find((v) => v === params.vista) ?? 'prestamos';
  const [q, setQ] = useState('');
  const [grupo, setGrupo] = useState<Grupo | 'Todas'>('Todas');

  const coincide = (texto: string, g: Grupo) => (grupo === 'Todas' || g === grupo) && normal(texto).includes(normal(q.trim()));
  const limpiar = () => { setQ(''); setGrupo('Todas'); };
  const cambiar = (v: Vista) => { limpiar(); router.setParams({ vista: v }); };

  const adeudos = tieneAdeudo ? PRESTAMOS.filter((p) => p.id === ADEUDO_PRESTAMO_ID) : [];
  const cuenta: Record<Vista, number> = { prestamos: PRESTAMOS.length, asistencias: ASISTENCIAS.length, adeudos: adeudos.length };
  const prestamos = PRESTAMOS.filter((p) => coincide(`${p.material} ${p.area}`, p.grupo));
  const porDevolver = prestamos.filter((p) => !p.devuelto);
  const devueltos = prestamos.filter((p) => p.devuelto);
  const asistencias = ASISTENCIAS.filter((a) => coincide(a.servicio, a.grupo));
  const origen: { grupo: Grupo }[] = vista === 'prestamos' ? PRESTAMOS : ASISTENCIAS;
  const chips: (Grupo | 'Todas')[] = ['Todas', ...new Set(origen.map((x) => x.grupo))];
  const vacio = vista === 'prestamos' ? !prestamos.length : vista === 'asistencias' ? !asistencias.length : false;

  return (
    <Screen live>
      <View accessibilityRole="tablist" style={{ flexDirection: 'row', backgroundColor: colors.disabled, borderRadius: radius.md, padding: spacing.xs }}>
        {VISTAS.map((v) => {
          const sel = v === vista;
          return (
            <Pressable
              key={v}
              accessibilityRole="tab"
              accessibilityState={{ selected: sel }}
              aria-selected={sel}
              accessibilityLabel={`${NOMBRE[v]}, ${cuenta[v]}`}
              onPress={() => cambiar(v)}
              style={{ flex: 1, minHeight: touch, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm, backgroundColor: sel ? colors.surface : 'transparent' }}>
              <ThemedText variant="smallStrong" style={{ color: sel ? colors.primary : colors.text, textAlign: 'center' }}>
                {`${NOMBRE[v]} (${cuenta[v]})`}
              </ThemedText>
            </Pressable>
          );
        })}
      </View>

      {vista !== 'adeudos' ? (
        <View style={{ gap: spacing.md }}>
          <Field
            label="Buscar"
            placeholder={vista === 'prestamos' ? 'Material o área' : 'Servicio'}
            value={q}
            onChangeText={setQ}
            returnKeyType="search"
            autoCorrect={false}
            trailing={
              q ? (
                <Pressable accessibilityRole="button" accessibilityLabel="Borrar búsqueda" onPress={() => setQ('')} style={{ width: touch, height: touch, alignItems: 'center', justifyContent: 'center', marginRight: -spacing.md }}>
                  <Icon name="clear" color={colors.textSecondary} />
                </Pressable>
              ) : (
                <Icon name="search" color={colors.textSecondary} />
              )
            }
          />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            {chips.map((c) => {
              const sel = c === grupo;
              return (
                <Pressable
                  key={c}
                  accessibilityRole="button"
                  accessibilityState={{ selected: sel }}
                  aria-pressed={sel}
                  accessibilityLabel={`Filtrar por ${c}`}
                  onPress={() => setGrupo(c)}
                  style={{ minHeight: touch, justifyContent: 'center', paddingHorizontal: spacing.lg, borderRadius: radius.full, borderWidth: 1, borderColor: sel ? colors.primary : colors.control, backgroundColor: sel ? colors.primarySoft : colors.surface }}>
                  <ThemedText variant="smallStrong" style={{ color: sel ? colors.primary : colors.text }}>{c}</ThemedText>
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}

      {vacio ? (
        <Notice tone="info" title="Sin resultados" text="No hay registros con esa búsqueda o ese filtro.">
          <Button variant="secondary" title="Quitar búsqueda y filtro" onPress={limpiar} style={{ alignSelf: 'flex-start' }} />
        </Notice>
      ) : null}

      {vista === 'prestamos' && porDevolver.length ? (
        <Group title="Por devolver">{porDevolver.map((p) => <PrestamoRow key={p.id} p={p} />)}</Group>
      ) : null}
      {vista === 'prestamos' && devueltos.length ? (
        <Group title="Devueltos">{devueltos.map((p) => <PrestamoRow key={p.id} p={p} />)}</Group>
      ) : null}

      {vista === 'asistencias' ? (
        <View style={{ gap: spacing.sm }}>
          {asistencias.length ? (
            <Group title="Registradas" footer="Aquí ves tus asistencias más recientes. El total del semestre está en Progreso.">
              {asistencias.map((a) => <Row key={a.id} title={a.servicio} subtitle={a.fecha}><Badge tone="success" label={a.cuenta} /></Row>)}
            </Group>
          ) : null}
          <TextLink label="¿Falta una asistencia? Repórtala" onPress={() => router.push('/reportar')} />
        </View>
      ) : null}

      {vista === 'adeudos' ? (
        adeudos.length ? (
          <Group title="Pendientes" footer="Un adeudo se cierra en el área donde se registró. Aquí no se hacen pagos.">
            {adeudos.map((p) => <PrestamoRow key={p.id} p={p} />)}
          </Group>
        ) : (
          <Notice tone="success" text="No tienes adeudos." />
        )
      ) : null}
    </Screen>
  );
}
