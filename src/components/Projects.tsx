'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const { t, language } = useLanguage();

  const projects = [
    {
      title: language === 'zh' ? '电商平台' : 'E-commerce Platform',
      description: language === 'zh' 
        ? '使用 Next.js 和 TailwindCSS 构建的现代化电商平台，支持购物车、支付等功能'
        : 'Modern e-commerce platform built with Next.js and TailwindCSS, featuring shopping cart and payment integration',
      tech: ['Next.js', 'React', 'TailwindCSS', 'Stripe'],
      image: '/project1.jpg',
      github: 'https://github.com',
      demo: 'https://demo.com',
    },
    {
      title: language === 'zh' ? '任务管理应用' : 'Task Management App',
      description: language === 'zh'
        ? '基于 React 和 shadcn/ui 的任务管理应用，支持拖拽排序和实时协作'
        : 'Task management app built with React and shadcn/ui, featuring drag-and-drop and real-time collaboration',
      tech: ['React', 'TypeScript', 'shadcn/ui', 'Firebase'],
      image: '/project2.jpg',
      github: 'https://github.com',
      demo: 'https://demo.com',
    },
    {
      title: language === 'zh' ? '个人博客系统' : 'Personal Blog System',
      description: language === 'zh'
        ? '使用 Next.js 和 MDX 构建的博客系统，支持 Markdown 编写和代码高亮'
        : 'Blog system built with Next.js and MDX, supporting Markdown writing and code highlighting',
      tech: ['Next.js', 'MDX', 'TailwindCSS', 'Vercel'],
      image: '/project3.jpg',
      github: 'https://github.com',
      demo: 'https://demo.com',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {t('projects.title')}
          </h2>
          <p className="text-gray-400 text-lg">{t('projects.description')}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group rounded-xl overflow-hidden bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                <div className="text-6xl opacity-20">🚀</div>
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-3 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    {t('projects.viewCode')}
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t('projects.viewProject')}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
