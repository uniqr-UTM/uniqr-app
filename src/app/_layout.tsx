import { SourceSans3_400Regular } from '@expo-google-fonts/source-sans-3/400Regular';
import { SourceSans3_600SemiBold } from '@expo-google-fonts/source-sans-3/600SemiBold';
import { SourceSans3_700Bold } from '@expo-google-fonts/source-sans-3/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { KeyboardProvider } from '@/components/keyboard';
import { AppStateProvider, useApp } from '@/state/app-state';
import { colors, fonts } from '@/theme';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <AppStateProvider>
      <StatusBar style="dark" />
      <KeyboardProvider statusBarTranslucent navigationBarTranslucent preserveEdgeToEdge>
        <Rutas />
      </KeyboardProvider>
    </AppStateProvider>
  );
}

function Rutas() {
  const { listo: datosListos, sesion } = useApp();
  const [fuentes, errorFuentes] = useFonts({ SourceSans3_400Regular, SourceSans3_600SemiBold, SourceSans3_700Bold });
  const listo = datosListos && (fuentes || !!errorFuentes);
  useEffect(() => {
    if (listo) SplashScreen.hideAsync();
  }, [listo]);
  if (!listo) return null;

  return (
    <Stack
      screenOptions={{
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontFamily: fonts.semibold },
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
        headerBackTitle: 'Atrás',
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Protected guard={sesion}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false, title: 'Inicio' }} />
        <Stack.Screen name="prestamo/[id]" options={{ title: 'Detalle del préstamo' }} />
        <Stack.Screen name="reportar" options={{ title: 'Reportar un error', headerBackTitle: 'Cancelar' }} />
        <Stack.Screen name="reporte/[folio]" options={{ title: 'Reporte' }} />
        <Stack.Screen name="reportes" options={{ title: 'Mis reportes' }} />
        <Stack.Screen name="guia/[slug]" />
        <Stack.Screen name="foto" options={{ title: 'Foto del material' }} />
      </Stack.Protected>
      <Stack.Protected guard={!sesion}>
        <Stack.Screen name="login" options={{ headerShown: false, title: 'Entrar' }} />
        <Stack.Screen name="recuperar" options={{ title: 'Restablecer contraseña' }} />
      </Stack.Protected>
      <Stack.Screen name="info/[slug]" />
      <Stack.Screen name="prueba" options={{ title: 'Panel de moderación' }} />
    </Stack>
  );
}
