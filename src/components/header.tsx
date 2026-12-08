
import Image from 'next/image';
import { getProxiedImageUrl } from '@/lib/utils';

export default function Header() {
  return (
    <header className="text-center mb-6">
      <Image 
        src="/images/logo-coracoes-contorno-branco.png" 
        alt="Logo Corações Sagrados" 
        width={448} 
        height={166}
        className="mx-auto mb-4 w-full max-w-md rounded-md"
        priority
      />
    </header>
  );
}
