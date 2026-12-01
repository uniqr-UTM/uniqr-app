import { Tabs } from 'expo-router';

import { Icon, type IconName } from '@/components/icon';
import { colors, fonts, spacing, type } from '@/theme';

const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Inicio', icon: 'home' },
  { name: 'historial', title: 'Historial', icon: 'history' },
  { name: 'progreso', title: 'Progreso', icon: 'progress' },
  { name: 'tramites', title: 'Trámites', icon: 'tasks' },
  { name: 'perfil', title: 'Perfil', icon: 'person' },
];

/** Pestañas JS (no NativeTabs) para que la prueba se vea igual en Android, iOS y navegador. */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelPosition: 'below-icon',
        tabBarLabelStyle: { fontFamily: fonts.semibold, fontSize: 12 },
        // En web no hay inset inferior y la altura por defecto recorta las etiquetas.
        tabBarStyle: { backgroundColor: colors.surface, ...(process.env.EXPO_OS === 'web' && { height: 64, paddingBottom: spacing.sm }) },
        headerTitleAlign: 'left',
        headerTitleStyle: type.title,
        headerTitleContainerStyle: { marginHorizontal: spacing.lg },
        headerStyle: { backgroundColor: colors.background },
        headerShadowVisible: false,
      }}>
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{ title: t.title, tabBarIcon: ({ color }) => <Icon name={t.icon} color={String(color)} size={24} /> }}
        />
      ))}
    </Tabs>
  );
}
