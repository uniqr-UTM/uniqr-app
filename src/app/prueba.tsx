import { router } from 'expo-router';
import { Switch, View } from 'react-native';

import { Button } from '@/components/button';
import { Group } from '@/components/group';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/state/app-state';
import { colors, spacing } from '@/theme';

/** Solo para quien modera la prueba de usabilidad. */
export default function Prueba() {
  const { simulaSinConexion, sinConexion, setSinConexion, adeudoCerrado, setAdeudoCerrado, reiniciar } = useApp();
  return (
    <Screen>
      <ThemedText>Cambia el escenario entre tareas. Quien participa no debe ver esta pantalla.</ThemedText>
      <ThemedText variant="small">
        {`La app también detecta el modo avión. Conexión ahora: ${sinConexion && !simulaSinConexion ? 'sin red en el dispositivo' : sinConexion ? 'simulada sin conexión' : 'con conexión'}.`}
      </ThemedText>
      <Group title="Escenario">
        <Opcion label="Simular sin conexión" value={simulaSinConexion} onChange={setSinConexion} />
        <Opcion label="Adeudo de la probeta cerrado" value={adeudoCerrado} onChange={setAdeudoCerrado} />
      </Group>
      <Button
        title="Reiniciar para el siguiente participante"
        onPress={() => {
          reiniciar();
          router.replace('/'); // sin sesión, la ruta protegida lleva a Entrar
        }}
      />
    </Screen>
  );
}

function Opcion({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg }}>
      <ThemedText style={{ flex: 1 }}>{label}</ThemedText>
      <Switch accessibilityLabel={label} value={value} onValueChange={onChange} trackColor={{ true: colors.primary, false: colors.control }} thumbColor={colors.surface} />
    </View>
  );
}
