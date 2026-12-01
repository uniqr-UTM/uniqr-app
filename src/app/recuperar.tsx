import { Group, Steps } from '@/components/group';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';

export default function Recuperar() {
  return (
    <Screen>
      <ThemedText>La contraseña se restablece en persona, para proteger tus datos.</ThemedText>
      <Group title="Qué hacer">
        <Steps items={['Acude a Servicios Escolares con tu credencial.', 'Pide restablecer tu contraseña de UniQR.', 'Entra con la contraseña temporal que te den y cámbiala.']} />
      </Group>
      <ThemedText variant="small">Procedimiento de ejemplo: falta acordarlo con Servicios Escolares.</ThemedText>
    </Screen>
  );
}
