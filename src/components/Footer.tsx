'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Heart } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            © {currentYear} Yao. {t('footer.rights')}.
          </div>
          
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <span>{t('footer.builtWith')}</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>Next.js {t('footer.and')} TailwindCSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
