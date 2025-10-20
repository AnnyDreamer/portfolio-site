"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Experience() {
  const { language } = useLanguage();

  const experiences = [
    {
      period: language === "zh" ? "2023 — 至今" : "2023 — Present",
      title: language === "zh" ? "高级前端工程师" : "Senior Frontend Engineer",
      company: language === "zh" ? "科技公司" : "Tech Company",
      description:
        language === "zh"
          ? "负责构建和维护核心前端组件库，使用 React、Next.js 和 TypeScript 开发高性能的 Web 应用。与跨职能团队紧密合作，确保代码质量和用户体验。"
          : "Build and maintain core frontend component library, developing high-performance web applications using React, Next.js, and TypeScript. Collaborate closely with cross-functional teams to ensure code quality and user experience.",
      tech: ["React", "Next.js", "TypeScript", "TailwindCSS"],
      link: "#",
    },
    {
      period: language === "zh" ? "2021 — 2023" : "2021 — 2023",
      title: language === "zh" ? "前端工程师" : "Frontend Engineer",
      company: language === "zh" ? "互联网公司" : "Internet Company",
      description:
        language === "zh"
          ? "开发和优化多个面向用户的 Web 应用，实现响应式设计和无障碍访问。参与设计系统的构建，提升开发效率。"
          : "Developed and optimized multiple user-facing web applications, implementing responsive design and accessibility features. Participated in building design systems to improve development efficiency.",
      tech: ["React", "JavaScript", "Sass", "Webpack"],
      link: "#",
    },
    {
      period: language === "zh" ? "2020 — 2021" : "2020 — 2021",
      title: language === "zh" ? "初级前端开发" : "Junior Frontend Developer",
      company: language === "zh" ? "创业公司" : "Startup",
      description:
        language === "zh"
          ? "协助开发公司主要产品的前端界面，学习并应用现代前端技术栈。参与代码审查和团队技术分享。"
          : "Assisted in developing frontend interfaces for the company's main products, learning and applying modern frontend technology stacks. Participated in code reviews and team technical sharing.",
      tech: ["Vue.js", "JavaScript", "CSS3", "Git"],
      link: "#",
    },
  ];

  return (
    <section
      id="experience"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          {language === "zh" ? "工作经历" : "Experience"}
        </h2>
      </div>
      <div>
        <ol className="group/list">
          {experiences.map((exp, index) => (
            <li key={index} className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                  {exp.period}
                </header>
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-slate-200">
                    <div>
                      <a
                        className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                        href={exp.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block"></span>
                        <span>
                          {exp.title} · {exp.company}
                        </span>
                      </a>
                    </div>
                  </h3>
                  <p className="mt-2 text-sm leading-normal">{exp.description}</p>
                  <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                    {exp.tech.map((tech, techIndex) => (
                      <li key={techIndex} className="mr-1.5 mt-2">
                        <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                          {tech}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
