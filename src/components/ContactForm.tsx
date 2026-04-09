const ContactForm = () => {
  return (
    <section id="contact" className="bg-zinc-950 py-20 text-white">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">Contact</p>
        <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">Contact me today to find your dream home</h2>
        <p className="mt-4 text-zinc-300">This is a static contact form UI for portfolio presentation.</p>

        <form className="mt-8 space-y-5" onSubmit={(event) => event.preventDefault()}>
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-zinc-300">Name</label>
            <input
              id="name"
              type="text"
              placeholder="Your Name"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none transition focus:border-zinc-400"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-zinc-300">Email</label>
            <input
              id="email"
              type="email"
              placeholder="you@email.com"
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none transition focus:border-zinc-400"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-zinc-300">Message</label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell me what kind of property you are looking for..."
              className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none transition focus:border-zinc-400"
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-200"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
