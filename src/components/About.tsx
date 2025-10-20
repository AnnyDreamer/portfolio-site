'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Code2, Sparkles, Zap } from 'lucide-react';

export default function About() {
  const { t } = useLanguage();

  const highlights = [
    { icon: Code2, label: 'Clean Code' },
    { icon: Zap, label: 'Performance' },
    { icon: Sparkles, label: 'Modern Design' },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {t('about.title')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-300 leading-relaxed">
              {t('about.description')}
            </p>
            
            <div className="grid grid-cols-3 gap-4 pt-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-all duration-300"
                >
                  <item.icon className="w-8 h-8 text-purple-400" />
                  <span className="text-sm text-gray-400">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10 flex items-center justify-center">
              <div className="text-center space-y-4">
                <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  Yao
                </div>
                <div className="text-gray-400">Full Stack Developer</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
