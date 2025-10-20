"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { t, language } = useLanguage();

  const skills = [
    { name: "React", icon: "" },
    { name: "Next.js", icon: "" },
    { name: "TypeScript", icon: "" },
    { name: "TailwindCSS", icon: "" },
    { name: "JavaScript", icon: "" },
    { name: "shadcn/ui", icon: "" },
    { name: "Node.js", icon: "" },
    { name: "Git", icon: "" },
  ];

  return (
    <section
      id="about"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          {t("about.title")}
        </h2>
      </div>
      <div>
        <p className="mb-4 leading-relaxed">{t("about.description")}</p>
        <p className="mb-4 leading-relaxed">
          {language === "zh"
            ? "我的主要关注点是构建可访问、包容性的产品和数字体验。目前，我专注于使用现代前端技术栈开发高质量的 Web 应用，并不断学习和探索新技术。"
            : "My main focus these days is building accessible, inclusive products and digital experiences. Currently, I'm focused on developing high-quality web applications using modern frontend technology stacks, continuously learning and exploring new technologies."}
        </p>
        <p className="mb-4 leading-relaxed">
          {language === "zh"
            ? "在业余时间，我喜欢阅读技术博客、参与开源项目，以及与其他开发者交流学习。"
            : "In my spare time, I enjoy reading tech blogs, contributing to open source projects, and exchanging knowledge with other developers."}
        </p>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
          {skills.map((skill, index) => (
            <li key={index}>
              <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                {skill.name}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
