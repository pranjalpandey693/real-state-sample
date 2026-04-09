import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-950 text-zinc-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <p className="text-xl font-semibold text-white">Cristiana Verro</p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400">
            Luxury real estate guidance with a relationship-first approach. From strategy and marketing to negotiation
            and closing, every step is built around trust, communication, and results.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="https://www.instagram.com/cristiana.verro?igsh=YWdscG50M3B3bHk2"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition hover:border-zinc-500 hover:text-white"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm8.5 1.5h-8.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm5.25-.88a1.13 1.13 0 1 1 0 2.26 1.13 1.13 0 0 1 0-2.26Z" />
              </svg>
              Instagram
            </a>
            <a
              href="https://www.instagram.com/decorealtygroupinc/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition hover:border-zinc-500 hover:text-white"
            >
              Deco Realty Group
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Quick Links</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" className="transition hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link to="/properties" className="transition hover:text-white">
                Sold Properties
              </Link>
            </li>
            <li>
              <Link to="/reviews" className="transition hover:text-white">
                Reviews
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-zinc-400">
            <li>Serving buyers and sellers with Deco Realty Group</li>
            <li>Email: hello@cristianaverro.com</li>
            <li>Phone: (000) 000-0000</li>
            <li>
              <Link to="/contact" className="text-zinc-200 underline underline-offset-4 transition hover:text-white">
                Book a consultation
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Cristiana Verro. All rights reserved.</p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
