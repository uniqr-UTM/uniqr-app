import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Field } from '@/components/field';
import { TextLink } from '@/components/group';
import { FormScrollView } from '@/components/keyboard';
import { Notice } from '@/components/notice';
import { ThemedText } from '@/components/themed-text';
import { useApp } from '@/state/app-state';
import { colors, maxWidth, spacing, touch } from '@/theme';

export default function Login() {
  const { entrar } = useApp();
  const insets = useSafeAreaInsets();
  const [matricula, setMatricula] = useState('');
  const [password, setPassword] = useState('');
  const [ver, setVer] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [err, setErr] = useState<{ matricula?: string; password?: string; general?: string }>({});

  const enviar = async () => {
    const e: typeof err = {};
    if (!matricula) e.matricula = 'Escribe tu matrícula.';
    else if (matricula.length !== 10) e.matricula = `La matrícula tiene 10 dígitos y escribiste ${matricula.length}.`;
    if (!password) e.password = 'Escribe tu contraseña.';
    setErr(e);
    if (e.matricula || e.password) return;
    setCargando(true);
    const r = await entrar(matricula, password);
    if (r === 'ok') return; // la ruta protegida lleva a Inicio
    setCargando(false);
    setErr(
      r === 'sin-conexion'
        ? { general: 'No hay conexión. Revisa tu wifi o tus datos e inténtalo de nuevo.' }
        : { password: 'La matrícula y la contraseña no coinciden. Revísalas o restablece tu contraseña.' },
    );
  };

  return (
    <FormScrollView
      bottomOffset={spacing.xxl}
      style={{ flex: 1, backgroundColor: colors.background }}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', gap: spacing.xl, padding: spacing.lg, paddingTop: insets.top + spacing.xl, paddingBottom: insets.bottom + spacing.xl, width: '100%', maxWidth, alignSelf: 'center' }}>
      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="title" style={{ color: colors.primary }}>UniQR</ThemedText>
        <ThemedText>Consulta tus préstamos, asistencias y adeudos.</ThemedText>
      </View>

      {err.general ? <Notice tone="error" icon="offline" text={err.general} /> : null}

      <View style={{ gap: spacing.lg }}>
        <Field
          label="Matrícula"
          help="10 dígitos, como aparece en tu credencial"
          error={err.matricula}
          value={matricula}
          onChangeText={(t) => { setMatricula(t.replace(/\D/g, '').slice(0, 10)); setErr({ ...err, matricula: undefined }); }}
          keyboardType="number-pad"
          autoComplete="username"
          returnKeyType="next"
        />
        <Field
          label="Contraseña"
          error={err.password}
          value={password}
          onChangeText={(t) => { setPassword(t); setErr({ ...err, password: undefined }); }}
          secureTextEntry={!ver}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="current-password"
          returnKeyType="go"
          onSubmitEditing={enviar}
          trailing={
            <Pressable accessibilityRole="button" accessibilityLabel={ver ? 'Ocultar contraseña' : 'Mostrar contraseña'} onPress={() => setVer(!ver)} style={{ minHeight: touch, justifyContent: 'center' }}>
              <ThemedText variant="strong" style={{ color: colors.primary }}>{ver ? 'Ocultar' : 'Mostrar'}</ThemedText>
            </Pressable>
          }
        />
        <Button title="Entrar" loadingTitle="Entrando…" loading={cargando} onPress={enviar} />
        <View style={{ alignItems: 'center' }}>
          <TextLink label="Olvidé mi contraseña" onPress={() => router.push('/recuperar')} />
        </View>
      </View>

      <View style={{ alignItems: 'center' }}>
        <ThemedText variant="small" style={{ textAlign: 'center' }}>UniQR no sustituye tu credencial física.</ThemedText>
        <TextLink label="Aviso de privacidad" onPress={() => router.push({ pathname: '/info/[slug]', params: { slug: 'aviso' } })} />
      </View>
    </FormScrollView>
  );
}
