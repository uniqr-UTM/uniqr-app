import { useState, type ReactNode } from 'react';
import { RefreshControl, View } from 'react-native';

import { useApp } from '@/state/app-state';
import { colors, maxWidth, spacing } from '@/theme';

import { Button } from './button';
import { TextLink } from './group';
import { Icon } from './icon';
import { FormScrollView } from './keyboard';
import { Notice } from './notice';
import { ThemedText } from './themed-text';

/** Contenedor común. Con `live`, muestra cuándo se actualizaron los datos o el aviso sin conexión (H1). */
export function Screen({ children, live }: { children: ReactNode; live?: boolean }) {
  const { actualizando, actualizar } = useApp();
  return (
    <FormScrollView
      bottomOffset={spacing.xxl}
      style={{ flex: 1, backgroundColor: colors.background }}
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      refreshControl={live ? <RefreshControl refreshing={actualizando} onRefresh={() => void actualizar()} tintColor={colors.primary} colors={[colors.primary]} /> : undefined}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: live ? 0 : spacing.lg, paddingBottom: spacing.xxl, gap: spacing.xl, width: '100%', maxWidth, alignSelf: 'center' }}>
      {live ? <EstadoDatos /> : null}
      {children}
    </FormScrollView>
  );
}

function EstadoDatos() {
  const { sinConexion, actualizado, actualizando, actualizar } = useApp();
  const [fallo, setFallo] = useState(false);
  const reintentar = async () => setFallo(!(await actualizar()));

  if (sinConexion) {
    return (
      <Notice
        tone="warning"
        icon="offline"
        title="Sin conexión"
        text={`Ves los datos guardados ${actualizado}.${fallo && !actualizando ? ' Todavía no hay conexión. Revisa tu wifi o tus datos e inténtalo de nuevo.' : ''}`}>
        <Button variant="secondary" title="Reintentar" loadingTitle="Conectando…" loading={actualizando} onPress={reintentar} style={{ alignSelf: 'flex-start' }} />
      </Notice>
    );
  }
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', marginBottom: -spacing.md }}>
      <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.xs }}>
        <Icon name="clock" color={colors.textSecondary} size={18} />
        <ThemedText variant="small">{actualizando ? 'Actualizando…' : `Actualizado ${actualizado}`}</ThemedText>
      </View>
      <TextLink label="Actualizar" onPress={reintentar} />
    </View>
  );
}
