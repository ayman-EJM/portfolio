import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, FileText, Moon, Sun, X } from 'lucide-react';
import type { Language, ProfileConfig } from '../data/portfolioData';

interface ContactSectionProps {
  profile: ProfileConfig;
  lang: Language;
  isDark: boolean;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
  onOpenContact: () => void;
}

export function ContactFooterSection({
  profile,
  lang,
  isDark,
  onToggleTheme,
  onToggleLanguage,
  onOpenContact,
}: ContactSectionProps) {
  return (
    <footer
      id="contact"
      className="border-t border-zinc-200/70 bg-white/75 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/75"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-medium text-blue-700 dark:text-blue-400">
              {profile.availability[lang]}
            </span>
            <h2
              className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl lg:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              {lang === 'fr'
                ? 'Prêt à contribuer à vos projets web dès aujourd’hui.'
                : 'Ready to contribute to your front-end and full-stack web projects.'}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base">
              {lang === 'fr'
                ? 'Basé à Casablanca (Hay Mohammadi), je suis disponible pour un entretien technique ou un stage PFE en développement web.'
                : 'Based in Casablanca, Morocco, and available for technical interviews or a final-year Web Development internship (PFE).'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>{lang === 'fr' ? 'Envoyer un Message' : 'Send a Message'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={profile.cvPdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-200 dark:hover:border-zinc-600 whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Télécharger CV' : 'Download CV'}</span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-zinc-200/80 pt-8 text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-medium text-zinc-800 dark:text-zinc-200">
              © 2026 {profile.fullName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{profile.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              GitHub
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={onToggleLanguage}
              className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer"
            >
              {lang === 'fr' ? 'English' : 'Français'}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-1.5 hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              <span>{isDark ? (lang === 'fr' ? 'Clair' : 'Light') : (lang === 'fr' ? 'Sombre' : 'Dark')}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

interface ContactModalProps {
  isOpen: boolean;
  lang: Language;
  recipientEmail: string;
  onClose: () => void;
}

export function ContactModal({ isOpen, lang, recipientEmail, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Stage PFE');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  const options =
    lang === 'fr'
      ? ['Stage PFE', 'Projet Front-End', 'Mission Full Stack']
      : ['PFE Internship', 'Front-End Role', 'Full Stack Project'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-[#0D0D10] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="contact-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
            >
              {lang === 'fr' ? 'Contacter Aymane' : 'Contact Aymane'}
            </h2>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {recipientEmail} · 06 95 28 33 35
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label={lang === 'fr' ? 'Fermer le formulaire' : 'Close form'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 rounded-xl border border-zinc-200 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-blue-700 text-white">
              <Check className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              {lang === 'fr' ? 'Message prêt à l’envoi' : 'Message Prepared'}
            </h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {lang === 'fr'
                ? `Merci ${name}. Vous pouvez aussi écrire directement à ${recipientEmail}.`
                : `Thank you, ${name}. You can also reach out directly at ${recipientEmail}.`}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={`mailto:${recipientEmail}?subject=${encodeURIComponent(`[Portfolio] ${subject} - ${name}`)}&body=${encodeURIComponent(message)}`}
                className="rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800"
              >
                {lang === 'fr' ? 'Ouvrir dans Mail' : 'Open Mail Client'}
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-lg bg-zinc-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 cursor-pointer"
              >
                {lang === 'fr' ? 'Retour au Portfolio' : 'Back to Portfolio'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                {lang === 'fr' ? 'Votre Nom / Entreprise' : 'Your Name / Company'}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Karim Benali"
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-blue-600 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                {lang === 'fr' ? 'Adresse Email' : 'Email Address'}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="contact@entreprise.ma"
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-blue-600 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-700 dark:text-zinc-300">
                {lang === 'fr' ? 'Objet' : 'Subject'}
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-2">
                {options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSubject(option)}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      subject === option
                        ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                        : 'border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
              >
                {lang === 'fr' ? 'Message' : 'Message'}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'fr'
                    ? 'Bonjour Aymane, nous souhaitons échanger au sujet d’un stage PFE ou d’un projet web...'
                    : 'Hi Aymane, we would like to discuss a PFE internship or web project...'
                }
                className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 focus:border-blue-600 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-lg px-4 py-2.5 text-xs font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-200 cursor-pointer"
              >
                {lang === 'fr' ? 'Annuler' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
              >
                {lang === 'fr' ? 'Envoyer' : 'Send'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
