import hero from "../assets/hero.jpg";
import desk from "../assets/desk.jpg";
import project1 from "../assets/work/project1.jpg";
import project2 from "../assets/work/project2.jpg";
import project3 from "../assets/work/project3.jpg";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 text-neutral-800">
      {/* HERO */}
      <section className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Building Digital Experiences
            <br /> that <span className="text-purple-600">Inspire & Convert</span>
          </h1>
          <p className="mt-4 max-w-prose text-neutral-700">
            HeloVite crafts websites and digital products that move the needle — clean
            design, fast tech, and stories that connect.
          </p>

          <div className="mt-8">
            <a
              href="#services"
              className="inline-flex items-center rounded-md border border-purple-600 bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white hover:text-purple-600"
            >
              Our Services
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg">
          <img
            src={hero}
            alt="Creative team working together"
            className="aspect-video w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="grid items-center gap-10 py-10 md:grid-cols-2 md:py-16">
        <div className="order-1 overflow-hidden rounded-lg md:order-none">
          <img
            src={desk}
            alt="Workspace with design setup"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
        </div>

        <div>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            We Design. We Build.
            <br /> We <span className="text-purple-600">Elevate Brands</span>.
          </h2>
          <p className="mt-4 max-w-prose text-neutral-700">
            Strategy, design, and development — tailored for startups and
            growing teams. We blend sleek visuals with solid engineering.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-neutral-700 sm:grid-cols-2">
            <li className="rounded-md border border-purple-200 bg-white px-4 py-3">
              Brand & Web Design
            </li>
            <li className="rounded-md border border-purple-200 bg-white px-4 py-3">
              React / Next.js Apps
            </li>
            <li className="rounded-md border border-purple-200 bg-white px-4 py-3">
              Content & Copywriting
            </li>
            <li className="rounded-md border border-purple-200 bg-white px-4 py-3">
              Performance & SEO
            </li>
          </ul>

          <div className="mt-8">
            <a
              href="#work"
              className="inline-flex items-center rounded-md border border-purple-600 bg-white px-5 py-2.5 text-sm font-medium text-purple-600 transition hover:bg-purple-600 hover:text-white"
            >
              See Our Work
            </a>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="py-16">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Selected Work
          </h2>
          <p className="mt-2 text-neutral-700">
            A glimpse of what we’ve built for our partners.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Aurora Brand Website",
              desc: "Brand identity, web design, and frontend build.",
              image: project1,
            },
            {
              title: "Nimbus Dashboard",
              desc: "Data visualization and React UI system.",
              image: project2,
            },
            {
              title: "Flux Studio Portfolio",
              desc: "Minimal portfolio site with animations.",
              image: project3,
            },
          ].map((p) => (
            <a
              key={p.title}
              href="#"
              className="group overflow-hidden rounded-lg border border-purple-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition group-hover:opacity-100" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-neutral-900 group-hover:text-purple-700">
                  {p.title}
                </h3>
                <p className="mt-1 text-sm text-neutral-700">{p.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="grid items-start gap-10 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            About HeloVite
          </h2>
          <p className="mt-4 text-neutral-700">
            We’re a small, senior team focused on velocity and craft. We ship
            fast, iterate with you, and keep quality high.
          </p>
          <p className="mt-3 text-neutral-700">
            From landing pages to full product builds, we partner with founders
            and marketing teams to make ideas memorable — and measurable.
          </p>
        </div>
        <ul className="grid gap-4 text-sm text-neutral-700">
          <li className="rounded-md border border-purple-200 bg-white px-4 py-3">
            <span className="font-semibold text-neutral-900">30+ launches</span>{" "}
            across web & product.
          </li>
          <li className="rounded-md border border-purple-200 bg-white px-4 py-3">
            <span className="font-semibold text-neutral-900">Core stack:</span>{" "}
            React, Next.js, Tailwind, Vite.
          </li>
          <li className="rounded-md border border-purple-200 bg-white px-4 py-3">
            <span className="font-semibold text-neutral-900">Approach:</span>{" "}
            research → design → build → iterate.
          </li>
        </ul>
      </section>

      {/* CONTACT - Split layout (purple left, form right) */}
      <section id="contact" className="py-20 bg-gradient-to-b from-purple-50 to-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-2 text-neutral-700 max-w-2xl mx-auto">
            Let’s talk about your project. Tell us your vision and we’ll help
            make it real.
          </p>
        </div>

        <div className="mx-auto max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            {/* LEFT: contact info */}
            <div className="bg-gradient-to-br from-purple-600 via-purple-500 to-purple-400 text-white p-8 md:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  Contact Information
                </h3>
                <p className="text-purple-100 mb-8">
                  Reach out anytime. We’ll respond within 24 hours on business
                  days.
                </p>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-center gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-purple-100"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M2.25 6.75l8.954 4.477a.75.75 0 00.692 0L20.85 6.75M2.25 6.75v10.5a2.25 2.25 0 002.25 2.25h15a2.25 2.25 0 002.25-2.25V6.75M2.25 6.75l8.954 4.477a.75.75 0 00.692 0L20.85 6.75"
                      />
                    </svg>
                    support@helovite.vite
                  </li>
                  <li className="flex items-center gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-purple-100"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 5.25h18M3 9.75h18M3 14.25h18M3 18.75h18"
                      />
                    </svg>
                    +1 (123) 123-4567-8900
                  </li>
                  <li className="flex items-center gap-3">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-purple-100"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M17.657 16.657A8 8 0 116.343 5.343a8 8 0 0111.314 11.314z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    New York, USA
                  </li>
                </ul>
              </div>

              <div className="mt-10 hidden md:block">
                <div className="w-40 h-40 bg-white/10 rounded-full blur-2xl mx-auto" />
              </div>
            </div>

            {/* RIGHT: form */}
            <div className="p-8 md:p-10">
              <form
                className="grid gap-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Message sent! (You can hook this to your backend)");
                }}
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-neutral-700">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="mt-2 w-full border-b border-neutral-300 focus:border-purple-500 outline-none py-1 text-sm bg-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-neutral-700">
                      Your Email
                    </label>
                    <input
                      type="email"
                      placeholder="hello@helovite.vite"
                      className="mt-2 w-full border-b border-neutral-300 focus:border-purple-500 outline-none py-1 text-sm bg-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-neutral-700">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Let's work together"
                    className="mt-2 w-full border-b border-neutral-300 focus:border-purple-500 outline-none py-1 text-sm bg-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-neutral-700">
                    Message
                  </label>
                  <textarea
                    placeholder="Write your message..."
                    className="mt-2 w-full border-b border-neutral-300 focus:border-purple-500 outline-none py-1 text-sm bg-transparent min-h-[100px]"
                    required
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center rounded-md bg-purple-600 px-6 py-2.5 text-sm font-medium text-white transition hover:scale-[1.02] hover:bg-purple-700"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
