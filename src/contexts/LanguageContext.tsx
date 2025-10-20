'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'zh' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};

interface LanguageProviderProps {
  children: React.ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('zh');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    return value || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const translations = {
  zh: {
    nav: {
      home: '首页',
      about: '关于',
      skills: '技能',
      projects: '项目',
      contact: '联系',
    },
    hero: {
      greeting: '你好，我是',
      name: 'Yao',
      title: '全栈开发工程师',
      description: '专注于构建现代化、高性能的 Web 应用程序',
      cta: '查看我的作品',
      contact: '联系我',
    },
    about: {
      title: '关于我',
      description: '我是一名充满热情的全栈开发工程师，专注于使用现代技术栈创建优雅且高效的 Web 应用。我热衷于学习新技术，并将其应用到实际项目中。',
    },
    skills: {
      title: '技术栈',
      description: '我擅长的技术和工具',
      frontend: '前端开发',
      styling: '样式设计',
      uiFramework: 'UI 框架',
      tools: '开发工具',
    },
    projects: {
      title: '精选项目',
      description: '这里展示了我最近的一些作品',
      viewProject: '查看项目',
      viewCode: '查看代码',
    },
    contact: {
      title: '联系我',
      description: '有任何问题或合作意向？欢迎随时联系我！',
      email: '邮箱',
      github: 'GitHub',
      send: '发送消息',
    },
    footer: {
      rights: '版权所有',
      builtWith: '使用',
      and: '和',
      built: '构建',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      name: 'Yao',
      title: 'Full Stack Developer',
      description: 'Focused on building modern, high-performance web applications',
      cta: 'View My Work',
      contact: 'Contact Me',
    },
    about: {
      title: 'About Me',
      description: "I'm a passionate full-stack developer focused on creating elegant and efficient web applications using modern technology stacks. I love learning new technologies and applying them to real-world projects.",
    },
    skills: {
      title: 'Tech Stack',
      description: 'Technologies and tools I work with',
      frontend: 'Frontend Development',
      styling: 'Styling',
      uiFramework: 'UI Framework',
      tools: 'Development Tools',
    },
    projects: {
      title: 'Featured Projects',
      description: 'Here are some of my recent works',
      viewProject: 'View Project',
      viewCode: 'View Code',
    },
    contact: {
      title: 'Get In Touch',
      description: 'Have a question or want to work together? Feel free to reach out!',
      email: 'Email',
      github: 'GitHub',
      send: 'Send Message',
    },
    footer: {
      rights: 'All rights reserved',
      builtWith: 'Built with',
      and: 'and',
      built: 'built',
    },
  },
};
