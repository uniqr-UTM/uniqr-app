import { useLocalSearchParams } from 'expo-router';

import { Documento } from '@/components/documento';
import { INFO } from '@/data/mock';

export default function Info() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  return <Documento doc={INFO[slug]} />;
}
