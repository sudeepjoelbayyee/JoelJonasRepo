import { Link, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Capabilities', path: '/capabilities' },
  { label: 'Work', path: '/work' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isDarkHeader =
  location.pathname.startsWith('/work/jgi') ||
  location.pathname.startsWith('/capabilities');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        
className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-smooth ${
  isDarkHeader
    ? scrolled
      ? 'bg-ink-950/90 backdrop-blur-xl border-b border-ink-700'
      : 'bg-transparent'
    : scrolled
      ? 'bg-cream-50/90 backdrop-blur-xl border-b border-ink-100'
      : 'bg-transparent'
}`}

      >
        <nav className="max-w-8xl mx-auto px-6 lg:px-12 h-16 md:h-20 flex items-center justify-between">
          <Link
            to="/"
            
className={`font-display text-xl md:text-2xl tracking-tight transition-opacity duration-300 hover:opacity-70 ${
  isDarkHeader ? 'text-cream-50' : 'text-ink-900'
}`}

            aria-label="Joel & Jonas home"
          >
            JOEL <span className={isDarkHeader ? 'text-ink-300 font-sans text-sm md:text-base align-middle' : 'text-ink-400 font-sans text-sm md:text-base align-middle'}>&</span> JONAS
          </Link>

          
<div className="hidden lg:flex items-center gap-10">
  {navLinks.map((link) => (
    <NavLink
      key={link.path}
      to={link.path === '/work' ? '/work/jgi' : link.path}
      end={link.path === '/'}
      className={({ isActive }) =>
        `text-sm font-medium tracking-wide transition-colors duration-300 link-underline ${
          isDarkHeader
            ? 'text-white hover:text-white'
            : isActive
              ? 'text-ink-900'
              : 'text-ink-500 hover:text-ink-900'
        }`
      }
    >
      {link.label === 'Work' ? "Joel's Gospel Inspirations" : link.label}
    </NavLink>
  ))}
</div>


          <div className="hidden lg:flex items-center">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-ink-900 text-cream-50 text-sm font-medium tracking-wide hover:bg-ink-800 transition-colors duration-300"
            >
              Start a Conversation
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <button
            className="lg:hidden p-2 -mr-2 text-ink-900"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div
            className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-cream-50 flex flex-col animate-fade-up">
            <div className="h-16 md:h-20 flex items-center justify-between px-6 border-b border-ink-100">
              <span className="font-display text-lg text-ink-900">Menu</span>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 -mr-2 text-ink-900"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col px-6 py-8 gap-1">
              {navLinks.map((link, i) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `font-display text-3xl py-3 transition-colors duration-300 ${
                      isActive ? 'text-ink-900' : 'text-ink-400 hover:text-ink-900'
                    }`
                  }
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-auto px-6 pb-8">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 w-full px-5 py-3.5 bg-ink-900 text-cream-50 text-sm font-medium tracking-wide"
              >
                Start a Conversation
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <p className="mt-6 text-xs font-mono uppercase tracking-[0.15em] text-ink-400">
                Digital Media & Growth
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
