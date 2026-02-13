export default function Home() {
  return (
    <main className="bg-[#0b1220] text-white min-h-screen">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-cyan-400">JAYANTH</h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="/resume.pdf"
          className="border border-cyan-400 px-4 py-2 rounded-lg text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
        >
          Resume ↓
        </a>
      </nav>

      {/* HERO */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20">

        <div className="max-w-xl">
          <p className="text-cyan-400 mb-4">Hi, I'm Jayanth P</p>

          <h2 className="text-5xl font-bold mb-6 text-cyan-300">
            Machine Learning & Backend Engineer
          </h2>

          <p className="text-gray-400 mb-6">
            I build scalable AI-powered systems and full-stack applications
            with production-ready backend architecture.
          </p>

          <div className="flex gap-4">
            <a
              href="/resume.pdf"
              className="border border-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-400 hover:text-black transition"
            >
              Download Resume
            </a>

            <a
              href="https://myntra-t8bn.onrender.com/"
              target="_blank"
              className="bg-cyan-500 px-6 py-3 rounded-lg hover:bg-cyan-400 transition"
            >
              View Live Demo
            </a>
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <img
            src="/profile.jpg"
            className="w-[400px] rounded-2xl shadow-2xl"
          />
        </div>

      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-10 py-20 bg-[#0f172a]">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10">
          Featured Project
        </h2>

        <div className="bg-[#111827] p-8 rounded-xl border border-gray-700">
          <h3 className="text-xl font-semibold mb-2">
            Myntra Clone – Full Stack E-Commerce
          </h3>

          <p className="text-gray-400 mb-4">
            Full-stack e-commerce platform with authentication,
            product management, cart system and backend integration.
          </p>

          <a
            href="https://myntra-t8bn.onrender.com/"
            target="_blank"
            className="border border-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-400 hover:text-black transition"
          >
            Live Demo
          </a>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="px-10 py-20">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10">
          Experience
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-[#111827] p-8 rounded-xl border border-gray-700">
            <h3 className="text-xl font-semibold">
              Software Development Intern
            </h3>
            <p className="text-cyan-400">Mevi Technologies</p>
          </div>

          <div className="bg-[#111827] p-8 rounded-xl border border-gray-700">
            <h3 className="text-xl font-semibold">
              Java Full Stack Intern
            </h3>
            <p className="text-cyan-400">KodNest</p>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-10 py-20 bg-[#0f172a]">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">
          Contact
        </h2>

        <p className="text-gray-400">
          Email: your-email@gmail.com
        </p>
      </section>

    </main>
  );
}

