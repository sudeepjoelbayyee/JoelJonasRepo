import { Link } from 'react-router-dom';
import { Youtube, ArrowUpRight } from 'lucide-react';

const footerLinks = [
  { label: 'Home', path: '/' },
  { label: 'Capabilities', path: '/capabilities' },
  { label: "Joel's Gospel Inspirations", path: '/work/jgi' },
  { label: 'About', path: '/about' },
  { label: 'How We Work', path: '/how-we-work' },
  { label: 'Contact', path: '/contact' },
];

const socialLinks = [
  {
    label: 'Joel’s Gospel Inspirations — English',
    href: 'https://www.youtube.com/@joelsgospelinspirations',
    icon: Youtube,
  },
  {
    label: 'JGI Hindi',
    href: 'https://www.youtube.com/@JGI_Hindi',
    icon: Youtube,
  },
];

// Gmail compose URL with the recipient pre-filled.
const GMAIL_COMPOSE_DESTINATION =
  'https://mail.google.com/mail/?view=cm&fs=1&to=collabs.joelsgospel@gmail.com';

// Ask Google to show its account chooser before continuing to Gmail.
const GMAIL_COMPOSE_URL =
  'https://accounts.google.com/AccountChooser?service=mail&continue=' +
  encodeURIComponent(GMAIL_COMPOSE_DESTINATION);

export function Footer() {
  return (
    <footer className="bg-ink-950 text-cream-50 grain">
      <div className="max-w-8xl mx-auto px-6 lg:px-12 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">

          {/* Brand and YouTube Channels */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="font-display text-3xl lg:text-4xl tracking-tight"
            >
              JOEL{' '}
              <span className="text-ink-500 font-sans text-lg lg:text-xl align-middle">
                &
              </span>{' '}
              JONAS
            </Link>

            <p className="mt-4 text-xs font-mono uppercase tracking-[0.2em] text-ink-400">
              Digital Media & Growth
            </p>

            <p className="mt-6 max-w-md text-ink-300 leading-relaxed text-base">
              Independent digital media and growth team founded by Sudeep Joel
              & Sushanth Jonas.
            </p>

            {/* YouTube Social Links */}
            <div className="mt-8 flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="w-10 h-10 flex items-center justify-center border border-ink-700 hover:border-ink-500 hover:bg-ink-800 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4 text-ink-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 lg:col-start-7">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-ink-500 mb-6">
              Navigation
            </p>

            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-ink-200 hover:text-cream-50 transition-colors duration-300 link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in Touch */}
          <div className="lg:col-span-3">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-ink-500 mb-6">
              Get in Touch
            </p>

            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-ink-200 hover:text-cream-50 transition-colors duration-300"
            >
              collabs.joelsgospel@gmail.com
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <p className="mt-4 text-sm text-ink-400">
              Available for long-term partnerships worldwide.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 border border-ink-700 text-cream-50 text-sm font-medium hover:bg-ink-800 transition-colors duration-300"
            >
              Start a Conversation
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-20 pt-8 border-t border-ink-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-ink-500">
            © 2026 Joel & Jonas. All rights reserved.
          </p>

          <p className="text-xs text-ink-500 font-mono">
            Creative Production · Digital Strategy · Audience Growth
          </p>
        </div>
      </div>
    </footer>
  );
}