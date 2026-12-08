import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#about', label: 'About & Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Education & Certs' },
  { href: '#contact', label: 'Contact' }
];

export default function Navbar({ name, resolvedTheme, isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState(null);

  const initials = (name || 'RD')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  return (
    <motion.header
      className="site-header"
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
    >
      <div className="container">
        <nav className="nav-shell" aria-label="Primary navigation">
          <motion.a
            href="#top"
            className="brand-mark"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.span
              className="brand-badge"
              aria-hidden="true"
              whileHover={{ rotate: 12 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            >
              {initials}
            </motion.span>
            <span>{name || 'Portfolio'}</span>
          </motion.a>

          <ul
            className="nav-links"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isHovered = hoveredHref === item.href;
              return (
                <li key={item.href} style={{ position: 'relative' }}>
                  <a
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    style={{ position: 'relative', zIndex: 1 }}
                  >
                    {isHovered && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        className="nav-hover-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 2 }}>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav-actions">
            <motion.button
              type="button"
              className="theme-switch"
              data-resolved-theme={resolvedTheme}
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            >
              <span className="theme-switch__track" aria-hidden="true">
                <motion.span
                  className="theme-switch__thumb"
                  layout
                  animate={{ x: isDark ? 22 : 0, rotate: isDark ? 0 : 180 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 26 }}
                >
                  {isDark ? <Moon size={12} strokeWidth={2.4} /> : <Sun size={12} strokeWidth={2.4} />}
                </motion.span>
              </span>
              <span className="theme-switch__label">{isDark ? 'Dark' : 'Light'}</span>
            </motion.button>

            <motion.button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
              whileTap={{ scale: 0.92 }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              className="mobile-drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            >
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
