import { useLocalSearchParams } from 'expo-router';

import { Documento } from '@/components/documento';
import { GUIAS } from '@/data/mock';

export default function Guia() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  return <Documento doc={GUIAS[slug]} />;
}
