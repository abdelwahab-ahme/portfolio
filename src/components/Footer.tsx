
import {
  ArrowUp,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';

import abdo from '../assets/images/abdo.png';
import { UI_COPY } from '../data/defaults';
import { Language } from '../types/portfolio';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const copy = UI_COPY[lang].footer;
  const year = new Date().getFullYear();
  const isArabic = lang === 'ar';

  const navLinks = [
    { label: isArabic ? 'الرئيسية' : 'Home', id: 'top' },
    { label: isArabic ? 'المهارات' : 'Skills', id: 'skills' },
    { label: isArabic ? 'المشاريع' : 'Projects', id: 'projects' },
    { label: isArabic ? 'الشهادات' : 'Credentials', id: 'credentials' },
    { label: isArabic ? 'المسارات' : 'About', id: 'about' },
    { label: isArabic ? 'التواصل' : 'Contact', id: 'contact' },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'www.linkedin.com/in/abdelwahab-hagag-952a66242',
      label: 'LinkedIn',
    },
    // {
    //   icon: Github,
    //   href: 'https://github.com/',
    //   label: 'GitHub',
    // },
    {
      icon: Mail,
      href: 'mailto:abdelwahabhagag3@gmail.com',
      label: 'Email',
    },
    {
      icon: Phone,
      href: 'tel:+201286865533',
      label: 'Phone',
    },
  ];

  return (
    <footer
  className="relative overflow-hidden border-t border-cyan-400/20 bg-[#071923] pt-10 pb-6 sm:pt-14 sm:pb-10"
  dir={isArabic ? 'rtl' : 'ltr'}
>
      {/* Top Gradient Line */}
      {/* <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600" /> */}

      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(34,211,238,0.10),transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">

          {/* Brand & Bio */}
          <div className="flex flex-col items-start md:col-span-5">

            <a
              href="#top"
              className="mb-4 inline-flex items-center"
            >
              <img
                src={abdo}
                alt="Abdelwahab Hagag"
                className="h-20 w-auto object-contain transition-transform duration-300 hover:scale-105 sm:h-24"
              />
            </a>

            <p className="mb-6 max-w-sm text-xs leading-7 text-slate-400 sm:text-sm">
              {isArabic
                ? 'عبدالوهاب حجاج، مطور برمجيات مهتم بتطوير تطبيقات الويب والموبايل، وتصميم تجارب رقمية حديثة تجمع بين الأداء والإبداع.'
                : 'Abdelwahab Hagag, a passionate software developer focused on building modern web and mobile applications with great performance and user experience.'}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-400 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">

            <h2 className="relative mb-6 inline-block text-sm font-bold tracking-wider text-white">
              {isArabic ? 'روابط سريعة' : 'Quick Navigation'}
              <span className="absolute -bottom-2 inset-x-0 h-1 rounded-full bg-cyan-400" />
            </h2>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 md:grid-cols-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="group flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors duration-200 hover:text-cyan-400 sm:text-sm"
                >
                  <span className="text-cyan-400 transition-transform duration-200 group-hover:scale-125">
                    ›
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-row items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-end md:justify-between">

            {/* Download CV */}
            <a
              href="/Abdelwahab_Hagag_CV.pdf"
              download="Abdelwahab_Hagag_CV.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/5 px-4 py-3 text-xs font-bold text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.1)] transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/15"
            >
              <Download className="h-4 w-4" />
              <span>{isArabic ? 'تحميل السيرة الذاتية' : 'Download CV'}</span>
            </a>

            {/* Back To Top */}
            <a
              href="#top"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-xs font-bold text-slate-300 transition-all duration-300 hover:border-cyan-400/40 hover:text-cyan-400"
            >
              <span>{copy.backTop}</span>
              <ArrowUp className="h-4 w-4 text-cyan-400" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-center gap-2 pt-7 text-center text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} Abdelwahab Hagag. {copy.rights}
          </p>
          <span className="hidden sm:inline">•</span>
          <p className="text-cyan-500/70">
            {isArabic ? 'صُنع بشغف وإبداع' : 'Made with passion & creativity'}
          </p>
        </div>

      </div>
    </footer>
  );
}
