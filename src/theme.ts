import type { TextStyle } from 'react-native';

/** Paleta «3. Vino moderno – Para alumnos» de uniqr_paletas_estilo_utm.html. Solo modo claro en esta versión. */
export const colors = {
  primary: '#7A1F2B',
  primaryPressed: '#5E1620',
  primarySoft: '#F6E9EA',
  onPrimary: '#FFFFFF',
  background: '#FAF7F5',
  surface: '#FFFFFF',
  pressed: '#F3ECE9',
  text: '#1F1A1A',
  textSecondary: '#5B4F4F',
  separator: '#E3D8D4',
  /** Borde de controles: 3:1 o más sobre blanco (WCAG 1.4.11). */
  control: '#857777',
  disabled: '#E6DEDB',
  success: '#047857',
  successSoft: '#ECFDF5',
  warning: '#7C2D12',
  warningSoft: '#FFF4E8',
  warningAccent: '#F3973D',
  error: '#B91C1C',
  errorSoft: '#FEF2F2',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 12, full: 999 } as const;
/** Área táctil mínima (dp). */
export const touch = 48;
export const maxWidth = 560;

/**
 * Fuente incluida en la app para que se vea igual en todos los teléfonos. El peso va en el nombre de
 * la familia, sin fontWeight.
 */
export const fonts = { regular: 'SourceSans3_400Regular', semibold: 'SourceSans3_600SemiBold', bold: 'SourceSans3_700Bold' } as const;

export const type = {
  title: { fontFamily: fonts.bold, fontSize: 26, color: colors.text },
  heading: { fontFamily: fonts.semibold, fontSize: 18, color: colors.text },
  strong: { fontFamily: fonts.semibold, fontSize: 16, color: colors.text },
  body: { fontFamily: fonts.regular, fontSize: 16, color: colors.text },
  small: { fontFamily: fonts.regular, fontSize: 14, color: colors.textSecondary },
  smallStrong: { fontFamily: fonts.semibold, fontSize: 14, color: colors.text },
} as const satisfies Record<string, TextStyle>;
