// const ContactForm = () => {
//   return (
//     <section id="contact" className="bg-zinc-50 py-20">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//         <div className="grid overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-xl lg:grid-cols-2">
//           <div className="relative min-h-[22rem] lg:min-h-full">
//             <img src="/contactpic.jpg" alt="Real estate consultation" className="h-full w-full object-cover" />
//             <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/55 to-zinc-950/15" />
//             <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
//               <p className="text-xs uppercase tracking-[0.2em] text-zinc-200">Let's Connect</p>
//               <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">Your next move starts with the right plan.</h3>
//               <p className="mt-3 max-w-md text-zinc-100">Share your goals and I will guide you through every step with confidence.</p>
//             </div>
//           </div>

//           <div className="p-6 sm:p-10 lg:p-12">
//             <p className=" uppercase text-3xl tracking-[0.2em] text-zinc-500">Contact Cristiana</p>
//             <br></br>
//             <p className="mt-4 text-zinc-600">Buying, selling, or just curious on how or when to get started? Use the form below to sign up to schedule time to chat about real estate. I look forward to hearing from you. </p>

//             <form className="mt-8 space-y-5" onSubmit={(event) => event.preventDefault()}>
//               <div>
//                 <label htmlFor="name" className="mb-2 block text-sm text-zinc-600">
//                   Name
//                 </label>
//                 <input
//                   id="name"
//                   type="text"
//                   placeholder="Your Name"
//                   className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-500"
//                 />
//               </div>

//               <div>
//                 <label htmlFor="email" className="mb-2 block text-sm text-zinc-600">
//                   Email
//                 </label>
//                 <input
//                   id="email"
//                   type="email"
//                   placeholder="you@email.com"
//                   className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-500"
//                 />
//               </div>

//               <div>
//                 <label htmlFor="message" className="mb-2 block text-sm text-zinc-600">
//                   Message
//                 </label>
//                 <textarea
//                   id="message"
//                   rows={5}
//                   placeholder="Tell me what kind of property you are looking for..."
//                   className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-500"
//                 />
//               </div>

//               <button
//                 type="submit"
//                 className="rounded-full bg-zinc-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
//               >
//                 Send Message
//               </button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactForm;


const ContactForm = () => {
  return (
    <section id="contact" className="bg-zinc-50 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-stretch lg:px-8">
        
        {/* LEFT: Image */}
        <div className="flex justify-center md:justify-start">
          <img
            src="/contactpic.jpg"
            alt="Real estate consultation"
            className="h-auto max-h-[620px] w-auto max-w-full rounded-2xl bg-zinc-100 object-contain shadow-xl"
          />
        </div>

        {/* RIGHT: Form Content */}
        <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-6 shadow-xl sm:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
              Contact Cristiana
            </p>

            <h2 className="mt-3 text-3xl font-semibold text-zinc-900 sm:text-4xl">
              Let’s plan your next move
            </h2>

            <p className="mt-5 text-zinc-600">
              Buying, selling, or just curious on how or when to get started? 
              Use the form below to schedule time to chat about real estate.
              I look forward to hearing from you.
            </p>
          </div>

          <form
            className="mt-8 space-y-5"
            onSubmit={(event) => event.preventDefault()}
          >
            <div>
              <label className="mb-2 block text-sm text-zinc-600">
                Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-600">
                Email
              </label>
              <input
                type="email"
                placeholder="you@email.com"
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-600">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Tell me what kind of property you are looking for..."
                className="w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-zinc-500"
              />
            </div>

            <button
              type="submit"
              className="rounded-full bg-zinc-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;