// import { NavLink } from 'react-router-dom';

// const navLinks = [
//   { label: 'Home', to: '/' },
//   { label: 'About', to: '/about' },
//   { label: 'Sold Properties', to: '/properties' },
//   { label: 'Reviews', to: '/reviews' },
//   { label: 'Contact', to: '/contact' },
// ];

// const linkClasses = ({ isActive }: { isActive: boolean }) =>
//   `text-sm font-medium transition ${isActive ? 'text-zinc-950' : 'text-zinc-600 hover:text-zinc-950'}`;

// const Navbar = () => {
//   return (
//     <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/95 backdrop-blur">
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
//         <NavLink to="/" className="text-lg font-semibold tracking-wide text-zinc-900">
//           Cristiana Verro
//         </NavLink>

//         <ul className="hidden items-center gap-8 md:flex">
//           {navLinks.map((link) => (
//             <li key={link.to}>
//               <NavLink to={link.to} className={linkClasses}>
//                 {link.label}
//               </NavLink>
//             </li>
//           ))}
//         </ul>

//         <NavLink
//           to="/contact"
//           className="rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
//         >
//           Let's Talk
//         </NavLink>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;

import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Sold Properties', to: '/properties' },
  { label: 'Reviews', to: '/reviews' },
  { label: 'Contact', to: '/contact' },
];

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-medium transition ${
    isActive ? 'text-zinc-950' : 'text-zinc-600 hover:text-zinc-950'
  }`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/95 backdrop-blur">
      <nav className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        
        {/* Top Row */}
        <div className="flex items-center justify-between">
          <NavLink to="/" className="text-lg font-semibold tracking-wide text-zinc-900">
            Cristiana Verro
          </NavLink>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkClasses}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* Desktop Button */}
            <NavLink
              to="/contact"
              className="hidden rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700 md:inline-block"
            >
              Let's Talk
            </NavLink>

            {/* Mobile Hamburger */}
            <button
              onClick={toggleMenu}
              className="md:hidden text-zinc-900"
            >
              {isOpen ? (
                // Close icon
                <span className="text-2xl">✕</span>
              ) : (
                // Hamburger
                <span className="text-2xl">☰</span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="mt-4 space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg md:hidden">
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block text-base font-medium ${
                        isActive
                          ? 'text-zinc-950'
                          : 'text-zinc-600 hover:text-zinc-950'
                      }`
                    }
                    onClick={closeMenu}
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className="block w-full rounded-full bg-zinc-900 px-5 py-3 text-center text-sm font-medium text-white transition hover:bg-zinc-700"
            >
              Let's Talk
            </NavLink>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;