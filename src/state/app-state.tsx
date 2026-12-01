import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useEffect, useMemo, useState, type ReactNode } from 'react';

import { ADEUDO_PRESTAMO_ID, SNAPSHOT_TIME, TEST_USER } from '@/data/mock';

export type Reporte = {
  folio: string;
  /** Préstamo reportado; ausente si es una asistencia que falta. */
  prestamoId?: string;
  asunto: string;
  motivo: string;
  detalle: string;
  estado: 'En revisión' | 'Pendiente de enviar';
};

type Data = {
  sesion: boolean;
  recordatorios: boolean;
  reportes: Reporte[];
  siguienteFolio: number;
  constancia: string | null;
  sinConexion: boolean;
  adeudoCerrado: boolean;
  actualizado: string;
};

const INICIAL: Data = {
  sesion: false,
  recordatorios: true,
  reportes: [],
  siguienteFolio: 231,
  constancia: null,
  sinConexion: false,
  adeudoCerrado: false,
  actualizado: `hoy, ${SNAPSHOT_TIME}`,
};

const KEY = 'uniqr-prototipo-v1';
const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

function useAppValue() {
  const [data, setData] = useState<Data>(INICIAL);
  const [listo, setListo] = useState(false);
  const [actualizando, setActualizando] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((s) => s && setData({ ...INICIAL, ...JSON.parse(s) }))
      .catch(() => {})
      .finally(() => setListo(true));
  }, []);

  useEffect(() => {
    if (listo) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {});
  }, [data, listo]);

  return useMemo(() => {
    const set = (p: Partial<Data>) => setData((d) => ({ ...d, ...p }));
    const activo = (id: string) => data.reportes.find((r) => r.prestamoId === id);
    return {
      ...data,
      listo,
      actualizando,
      tieneAdeudo: !data.adeudoCerrado,
      reporteDe: activo,
      esAdeudo: (id: string) => !data.adeudoCerrado && id === ADEUDO_PRESTAMO_ID,

      async entrar(matricula: string, password: string): Promise<'ok' | 'sin-conexion' | 'incorrecta'> {
        await espera(600);
        if (data.sinConexion) return 'sin-conexion';
        if (matricula !== TEST_USER.matricula || password !== TEST_USER.password) return 'incorrecta';
        set({ sesion: true });
        return 'ok';
      },
      salir: () => set({ sesion: false }),

      async actualizar() {
        setActualizando(true);
        await espera(700);
        setActualizando(false);
        if (data.sinConexion) return false;
        set({ actualizado: 'hace un momento' });
        return true;
      },

      async enviarReporte(r: Omit<Reporte, 'folio' | 'estado'>) {
        await espera(700);
        const folio = `R-${String(data.siguienteFolio).padStart(4, '0')}`;
        setData((d) => ({
          ...d,
          siguienteFolio: d.siguienteFolio + 1,
          reportes: [{ ...r, folio, estado: d.sinConexion ? 'Pendiente de enviar' : 'En revisión' }, ...d.reportes],
        }));
        return folio;
      },
      retirarReporte: (folio: string) =>
        setData((d) => ({ ...d, reportes: d.reportes.filter((r) => r.folio !== folio) })),

      setRecordatorios: (v: boolean) => set({ recordatorios: v }),
      solicitarConstancia: () => set({ constancia: 'C-0088' }),
      cancelarConstancia: () => set({ constancia: null }),

      // Panel de quien modera la prueba
      setSinConexion: (v: boolean) =>
        setData((d) => ({
          ...d,
          sinConexion: v,
          reportes: v ? d.reportes : d.reportes.map((r) => ({ ...r, estado: 'En revisión' as const })),
        })),
      setAdeudoCerrado: (v: boolean) => set({ adeudoCerrado: v, constancia: null }),
      reiniciar: () => setData(INICIAL),
    };
  }, [data, listo, actualizando]);
}

const Ctx = createContext<ReturnType<typeof useAppValue> | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  return <Ctx value={useAppValue()}>{children}</Ctx>;
}

export function useApp() {
  const v = use(Ctx);
  if (!v) throw new Error('useApp debe usarse dentro de AppStateProvider');
  return v;
}
