"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
  const { language } = useLanguage();

  return (
    <section
      id="contact"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          {language === "zh" ? "联系方式" : "Contact"}
        </h2>
      </div>
      <div>
        <p className="mb-4 leading-relaxed">
          {language === "zh"
            ? "如果你对我的工作感兴趣，或者想要讨论潜在的合作机会，欢迎通过邮件或 GitHub 与我联系。我很乐意与你交流！"
            : "If you're interested in my work or want to discuss potential collaboration opportunities, feel free to reach out via email or GitHub. I'd love to hear from you!"}
        </p>
        <div className="mt-8">
          <a
            href="mailto:a548542926@163.com"
            className="inline-flex items-center font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group"
          >
            <span className="border-b border-transparent pb-px transition group-hover:border-teal-300 motion-reduce:transition-none">
              a548542926@163.com
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
