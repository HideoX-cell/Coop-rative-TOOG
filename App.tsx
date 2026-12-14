/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { HeroScene, AtelierVesselScene } from './components/WoodcraftScene';
import { WoodEssenceExplorer } from './components/CraftDiagrams';
import { ProductShowcase } from './components/ProductShowcase';
import { WoodShavingsBurst, ShavingBurstOrigin } from './components/WoodShavingsBurst';
import { Language, LocalizedProduct, TRANSLATIONS } from './i18n';
import {
  ArrowDown,
  Menu,
  X,
  Phone,
  Instagram,
  Facebook,
  Check,
  Globe,
  ChevronDown,
} from 'lucide-react';

const LANGUAGE_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
  { code: 'en', label: 'English' },
  { code: 'zgh', label: 'ⵜⴰⵎⴰⵣⵉⵖⵜ (Amazigh)' },
];

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('fr');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState<LocalizedProduct | null>(null);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerMessage, setCustomerMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);
  const [contactFlashKey, setContactFlashKey] = useState(0);
  const [isContactFlashing, setIsContactFlashing] = useState(false);
  const [shavingBurst, setShavingBurst] = useState<ShavingBurstOrigin | null>(null);

  const langMenuRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [langMenuOpen]);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 96;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const openInquiry = (product: LocalizedProduct | null = null) => {
    setInquiryProduct(product);
    setCustomerMessage(
      product
        ? `${t.modal.productMessagePrefix}${product.title}${t.modal.productMessageSuffix}`
        : t.modal.defaultMessage
    );
    setInquirySent(false);
    setInquiryModalOpen(true);
    setMenuOpen(false);
  };

  const scrollToContactAndFlash = () => {
    setMenuOpen(false);
    setLangMenuOpen(false);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
    window.setTimeout(() => {
      setContactFlashKey((k) => k + 1);
      setIsContactFlashing(true);
    }, 350);
  };

  useEffect(() => {
    if (!isContactFlashing) return;
    const timer = window.setTimeout(() => {
      setIsContactFlashing(false);
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [isContactFlashing, contactFlashKey]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  const selectLanguage = (code: Language) => {
    setLang(code);
    setLangMenuOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    setShavingBurst({
      id: Date.now(),
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShavingComplete = useCallback((id: number) => {
    setShavingBurst((prev) => (prev && prev.id === id ? null : prev));
  }, []);

  return (
    <div
      dir={t.dir}
      className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-nobel-gold selection:text-white"
    >
      <WoodShavingsBurst burst={shavingBurst} onComplete={handleShavingComplete} />

      {/* Top Bar: Circular Logo | 4 Nav Links | Langue & Commander */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F9F8F4]/95 backdrop-blur-md border-b border-stone-200/80 py-2.5'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center gap-8">
          <a
            href="#top"
            onClick={handleLogoClick}
            aria-label={t.nav.backToTopLabel}
            className="w-12 h-12 rounded-full overflow-hidden border border-nobel-gold/70 bg-white shadow-sm shrink-0 block transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <img
              src="/assets/aistudio/logo.coop_632aa6ff.jpeg"
              alt={t.nav.backToTopLabel}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
            <a
              href="#introduction"
              onClick={scrollToSection('introduction')}
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.introduction}
            </a>
            <a
              href="#creations"
              onClick={scrollToSection('creations')}
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.creations}
            </a>
            <a
              href="#savoir-faire"
              onClick={scrollToSection('savoir-faire')}
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.savoirFaire}
            </a>
            <a
              href="#contact"
              onClick={scrollToSection('contact')}
              className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            {/* Bouton Langue */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-stone-300 bg-white/85 text-stone-800 text-xs font-medium rounded-lg hover:border-stone-900 hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                <Globe size={14} className="text-nobel-gold" />
                <span>{t.nav.languageButton}</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-150 ${
                    langMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langMenuOpen && (
                <div
                  role="menu"
                  className="absolute end-0 mt-2 w-48 bg-white border border-stone-200 rounded-lg shadow-lg py-1 z-50"
                >
                  {LANGUAGE_OPTIONS.map((option) => {
                    const active = lang === option.code;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => selectLanguage(option.code)}
                        className={`w-full px-3.5 py-2 text-xs text-start flex items-center justify-between transition-colors ${
                          active
                            ? 'bg-stone-100 text-stone-900 font-semibold'
                            : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                        }`}
                      >
                        <span>{option.label}</span>
                        {active && <Check size={13} className="text-nobel-gold" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bouton Commander */}
            <button
              type="button"
              onClick={scrollToContactAndFlash}
              className="px-5 py-2.5 bg-stone-900 text-white text-xs font-medium rounded-lg hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.order}
            </button>
          </div>

          <button
            type="button"
            className="md:hidden text-stone-900 p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? t.nav.menuCloseLabel : t.nav.menuOpenLabel}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-6 text-xl font-serif">
          <a
            href="#introduction"
            onClick={scrollToSection('introduction')}
            className="text-stone-800 hover:text-nobel-gold transition-colors"
          >
            {t.nav.introduction}
          </a>
          <a
            href="#creations"
            onClick={scrollToSection('creations')}
            className="text-stone-800 hover:text-nobel-gold transition-colors"
          >
            {t.nav.creations}
          </a>
          <a
            href="#savoir-faire"
            onClick={scrollToSection('savoir-faire')}
            className="text-stone-800 hover:text-nobel-gold transition-colors"
          >
            {t.nav.savoirFaire}
          </a>
          <a
            href="#contact"
            onClick={scrollToSection('contact')}
            className="text-stone-800 hover:text-nobel-gold transition-colors"
          >
            {t.nav.contact}
          </a>

          <div className="flex flex-col items-center gap-2 pt-2 font-sans">
            <span className="text-xs uppercase tracking-widest text-stone-500 font-semibold">
              {t.nav.languageButton}
            </span>
            <div className="flex flex-wrap justify-center items-center gap-1 p-1 bg-stone-200/70 rounded-lg max-w-xs">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => selectLanguage(option.code)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    lang === option.code
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToContactAndFlash}
            className="px-6 py-3 bg-stone-900 text-white text-sm font-sans font-medium rounded-lg"
          >
            {t.nav.order}
          </button>
        </div>
      )}

      {/* Hero Section */}
      <header id="top" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        <HeroScene />

        {/* Radial Soft Cream Veil */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.88)_0%,rgba(249,248,244,0.48)_48%,rgba(249,248,244,0.12)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center pt-16">
          <p className="mb-5 text-xs tracking-[0.22em] uppercase font-semibold text-nobel-gold">
            {t.hero.kicker}
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.05] mb-8 text-stone-900">
            {t.hero.title}
            <span className="italic font-normal text-stone-600 text-2xl md:text-4xl block mt-4">
              {t.hero.subtitle}
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-xl text-stone-700 font-light leading-relaxed mb-12">
            {t.hero.description}
          </p>

          <div className="flex justify-center">
            <a
              href="#introduction"
              onClick={scrollToSection('introduction')}
              className="group flex flex-col items-center gap-2.5 text-xs font-medium tracking-widest uppercase text-stone-500 hover:text-stone-900 transition-colors"
            >
              <span>{t.hero.discover}</span>
              <span className="p-2.5 border border-stone-300 rounded-full group-hover:border-stone-900 transition-colors bg-white/70">
                <ArrowDown size={16} />
              </span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Brief Introduction */}
        <section id="introduction" className="py-24 bg-white border-t border-stone-200/70">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <div className="mb-3 text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">
                {t.intro.kicker}
              </div>
              <h2 className="font-serif text-4xl mb-6 leading-tight text-stone-900">
                {t.intro.title}
              </h2>
              <div className="w-16 h-0.5 bg-nobel-gold mb-4" />
            </div>

            <div className="md:col-span-8 text-lg text-stone-600 leading-relaxed space-y-6 max-w-prose">
              <p>
                <span className="text-5xl ltr:float-left rtl:float-right ltr:mr-3 rtl:ml-3 mt-[-6px] font-serif text-nobel-gold">
                  {t.intro.dropCap}
                </span>
                {t.intro.p1AfterDropCapBeforeBrand}
                <strong className="text-stone-900 font-medium">{t.intro.brandName}</strong>
                {t.intro.p1AfterBrand}
              </p>
              <p>{t.intro.p2}</p>
            </div>
          </div>
        </section>

        {/* Products Showcase (Images + Description Aside) */}
        <ProductShowcase content={t.showcase} onOrderClick={scrollToContactAndFlash} />

        {/* Savoir-faire & Essences */}
        <section id="savoir-faire" className="py-24 bg-stone-900 text-stone-100 overflow-hidden relative">
          <div className="container mx-auto px-6 md:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <div className="lg:col-span-5">
                <div className="mb-4 text-xs font-semibold tracking-[0.2em] text-nobel-gold uppercase">
                  {t.craft.kicker}
                </div>
                <h2 className="font-serif text-4xl md:text-5xl mb-6 text-white leading-tight">
                  {t.craft.title}
                </h2>
                <p className="text-base md:text-lg text-stone-300 mb-6 leading-relaxed">
                  {t.craft.p1}
                </p>
                <p className="text-base text-stone-400 leading-relaxed">{t.craft.p2}</p>
              </div>

              <div className="lg:col-span-7">
                <WoodEssenceExplorer content={t.craft} />
              </div>
            </div>
          </div>
        </section>

        {/* Atelier & Engagement Coopératif */}
        <section className="py-24 bg-white border-t border-stone-200">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-5">
              <div className="aspect-square bg-[#F5F4F0] rounded-xl overflow-hidden relative border border-stone-200">
                <AtelierVesselScene />
                <div className="absolute bottom-4 left-4 right-4 text-center text-xs text-stone-500 font-serif italic pointer-events-none">
                  {t.engagement.sceneCaption}
                </div>
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col justify-center">
              <div className="mb-3 text-xs font-semibold tracking-[0.2em] text-stone-500 uppercase">
                {t.engagement.kicker}
              </div>
              <h2 className="font-serif text-4xl mb-6 text-stone-900">{t.engagement.title}</h2>
              <p className="text-lg text-stone-600 mb-6 leading-relaxed max-w-prose">
                {t.engagement.p1}
              </p>
              <p className="text-lg text-stone-600 mb-8 leading-relaxed max-w-prose">
                {t.engagement.p2}
              </p>

              <div className="py-6 border-y border-stone-200">
                <p className="font-serif italic text-xl md:text-2xl text-stone-800 mb-3 leading-relaxed">
                  {t.engagement.quote}
                </p>
                <span className="text-xs font-semibold text-stone-500 tracking-widest uppercase">
                  {t.engagement.quoteAuthor}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with Facebook, GSM below Facebook, and Instagram */}
      <footer id="contact" className="bg-stone-900 text-stone-300 py-20 border-t border-stone-800">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-stone-800">
            <div className="md:col-span-5">
              <div className="text-white font-serif font-bold text-3xl mb-3">
                {t.footer.brandTitle}
              </div>
              <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
                {t.footer.description}
              </p>
            </div>

            <div
              className={`md:col-span-7 relative rounded-xl p-6 -m-6 transition-colors duration-300 ${
                isContactFlashing ? 'bg-stone-800/70' : ''
              }`}
            >
              {isContactFlashing && (
                <div
                  key={contactFlashKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl border-2 border-nobel-gold bg-nobel-gold/20 shadow-[0_0_36px_rgba(197,160,89,0.45)] animate-contact-flash"
                />
              )}

              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-nobel-gold mb-2">
                      <Facebook size={15} />
                      <span>{t.footer.facebookLabel}</span>
                    </div>
                    <a
                      href="https://www.facebook.com/cooperativetoog"
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-block text-base font-medium text-white hover:text-nobel-gold transition-colors"
                    >
                      cooperativetoog
                    </a>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-nobel-gold mb-2">
                      <Phone size={15} />
                      <span>{t.footer.gsmLabel}</span>
                    </div>
                    <a
                      href="tel:+212655662102"
                      dir="ltr"
                      className="inline-block text-base font-medium text-white hover:text-nobel-gold transition-colors tabular-nums whitespace-nowrap"
                    >
                      +212 655662102
                    </a>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-nobel-gold mb-2">
                    <Instagram size={15} />
                    <span>{t.footer.instagramLabel}</span>
                  </div>
                  <a
                    href="https://www.instagram.com/cooperativetoog"
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="inline-block text-base font-medium text-white hover:text-nobel-gold transition-colors"
                  >
                    @cooperativetoog
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="py-6 border-b border-stone-800 space-y-2 text-sm">
            <p className="text-stone-300 leading-relaxed">{t.footer.directContactNote}</p>
            <p className="text-stone-300">
              <span className="text-nobel-gold font-medium">{t.footer.managerLabel}</span>{' '}
              <span className="text-white font-semibold">Hicham Elaseri</span>
            </p>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
            <span>{t.footer.copyright}</span>
            <span dir="ltr">
              Facebook : cooperativetoog · Instagram : @cooperativetoog · GSM : +212 655662102
            </span>
          </div>
        </div>
      </footer>

      {/* Order / Inquiry Modal */}
      {inquiryModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          <div className="bg-[#F9F8F4] border border-stone-200 rounded-xl max-w-lg w-full p-6 md:p-8 shadow-xl">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-stone-200">
              <div>
                <h3 id="inquiry-modal-title" className="font-serif text-2xl text-stone-900">
                  {t.modal.title}
                </h3>
                {inquiryProduct && (
                  <p className="text-xs text-stone-500 mt-1">
                    {t.modal.selectedPiece} : {inquiryProduct.title}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setInquiryModalOpen(false)}
                className="p-2 text-stone-500 hover:text-stone-900 rounded-lg"
                aria-label={t.modal.closeLabel}
              >
                <X size={20} />
              </button>
            </div>

            {inquirySent ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-stone-900 text-nobel-gold flex items-center justify-center mx-auto">
                  <Check size={22} />
                </div>
                <h4 className="font-serif text-2xl text-stone-900">{t.modal.sentTitle}</h4>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {t.modal.sentDescBeforeGsm}
                  <strong dir="ltr" className="text-stone-900 tabular-nums">
                    +212 655662102
                  </strong>
                  {t.modal.sentDescMiddle}
                  <strong dir="ltr" className="text-stone-900">
                    @cooperativetoog
                  </strong>
                  .
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href="tel:+212655662102"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 text-white text-sm font-medium rounded-lg hover:bg-stone-800 transition-colors"
                  >
                    <Phone size={15} />
                    <span>{t.modal.callCta}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setInquiryModalOpen(false)}
                    className="px-4 py-2.5 text-sm font-medium text-stone-600 hover:text-stone-900"
                  >
                    {t.modal.closeBtn}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                    {t.modal.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.modal.namePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-lg text-sm text-stone-900 focus:outline-none focus:border-nobel-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                    {t.modal.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t.modal.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-lg text-sm text-stone-900 focus:outline-none focus:border-nobel-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                    {t.modal.messageLabel}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={customerMessage}
                    onChange={(e) => setCustomerMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-stone-300 rounded-lg text-sm text-stone-900 focus:outline-none focus:border-nobel-gold"
                  />
                </div>

                <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="tel:+212655662102"
                    className="text-xs font-medium text-stone-600 hover:text-stone-900 inline-flex items-center gap-1.5 tabular-nums"
                  >
                    <Phone size={13} className="text-nobel-gold" />
                    <span>{t.modal.directLabel}</span>
                  </a>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setInquiryModalOpen(false)}
                      className="px-4 py-2 text-sm font-medium text-stone-600 hover:text-stone-900"
                    >
                      {t.modal.cancelBtn}
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-stone-900 text-white text-sm font-medium rounded-lg hover:bg-stone-800 transition-colors"
                    >
                      {t.modal.submitBtn}
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
