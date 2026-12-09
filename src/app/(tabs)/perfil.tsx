import { router } from 'expo-router';
import { Pressable, Switch, View } from 'react-native';

import { Button } from '@/components/button';
import { confirmar } from '@/components/confirm';
import { Fact, Group, Row } from '@/components/group';
import { Screen } from '@/components/screen';
import { ThemedText } from '@/components/themed-text';
import { TEST_USER } from '@/data/mock';
import { useApp } from '@/state/app-state';
import { colors, spacing, touch } from '@/theme';

export default function Perfil() {
  const { recordatorios, setRecordatorios, reportes, salir } = useApp();
  const info = (slug: string) => () => router.push({ pathname: '/info/[slug]', params: { slug } });
  const pendientes = reportes.filter((r) => r.estado === 'Pendiente de enviar').length;
  const enviados = reportes.length - pendientes;
  const resumen = [
    enviados ? `${enviados} ${enviados === 1 ? 'enviado' : 'enviados'}` : '',
    pendientes ? `${pendientes} pendiente${pendientes === 1 ? '' : 's'} de enviar` : '',
  ].filter(Boolean).join(', ');

  return (
    <Screen live>
      <Group title="Tus datos" footer="¿Hay un dato incorrecto? Corrígelo en Servicios Escolares.">
        <Fact label="Nombre" value={TEST_USER.nombreCompleto} />
        <Fact label="Matrícula" value={TEST_USER.matricula} />
        <Fact label="Carrera" value={TEST_USER.carrera} />
      </Group>

      <Group title="Ayuda">
        <Row
          title="Mis reportes"
          subtitle={resumen || 'Aún no has enviado ninguno'}
          onPress={() => router.push('/reportes')}
        />
        <Row title="Cómo funciona UniQR" onPress={info('como')} />
        <Row title="Preguntas frecuentes" onPress={info('preguntas')} />
      </Group>

      <Group title="Privacidad">
        <Row title="Qué datos guarda UniQR" onPress={info('datos')} />
        <Row title="Quién puede ver mis datos" onPress={info('quien')} />
        <Row title="Aviso de privacidad" onPress={info('aviso')} />
      </Group>

      <Group title="Preferencias">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg }}>
          <View style={{ flex: 1 }}>
            <ThemedText variant="strong">Recordatorios por correo</ThemedText>
            <ThemedText variant="small">Un día antes de que venza un préstamo</ThemedText>
          </View>
          <Switch
            accessibilityLabel="Recordatorios por correo"
            value={recordatorios}
            onValueChange={setRecordatorios}
            trackColor={{ true: colors.primary, false: colors.control }}
            thumbColor={colors.surface}
          />
        </View>
      </Group>

      <Button
        variant="secondary"
        title="Cerrar sesión"
        onPress={() => confirmar({ titulo: '¿Cerrar sesión?', texto: 'Para volver a entrar necesitarás tu matrícula y tu contraseña.', si: 'Cerrar sesión', no: 'Quedarme', onSi: salir })}
      />

      {/* Mantener presionado abre el panel de quien modera la prueba; no forma parte del producto. */}
      <Pressable onLongPress={() => router.push('/prueba')} delayLongPress={1500} style={{ minHeight: touch, justifyContent: 'center' }}>
        <ThemedText variant="small" style={{ textAlign: 'center' }}>UniQR, prototipo 1.0</ThemedText>
      </Pressable>
    </Screen>
  );
}
