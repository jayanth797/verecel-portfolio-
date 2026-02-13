export default function Home() {
  return (
    <main className="bg-[#0b1220] text-white min-h-screen">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-cyan-400">JAYANTH</h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#achievements">Achievements</a>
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
      <section className="flex flex-col md:flex-row items-center justify-center gap-12 px-10 py-20">
        <div className="max-w-xl">
          <p className="text-cyan-400 mb-4">Hi, I&apos;m Jayanth P</p>

          <h2 className="text-5xl font-bold mb-6 text-cyan-300">
            Machine Learning & Backend Engineer
          </h2>

          <p className="text-gray-400 mb-6">
            I build scalable AI-powered systems and full-stack applications
            with production-ready backend architecture and modern frameworks.
          </p>

          <div className="flex gap-4">
            <a
              href="/resume.pdf"
              className="border border-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-400 hover:text-black transition"
            >
              Download Resume
            </a>
          </div>

          <div className="flex gap-6 mt-6 text-gray-400">
            <a
              href="https://github.com/jayanth797"
              target="_blank"
              className="hover:text-cyan-400 transition flex items-center gap-2"
            >
              <span>GitHub</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>
            </a>
            <a
              href="https://www.linkedin.com/in/jayan6767/"
              target="_blank"
              className="hover:text-cyan-400 transition flex items-center gap-2"
            >
              <span>LinkedIn</span>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" /></svg>
            </a>
          </div>
        </div>

        <div className="mt-10 md:mt-0">
          <img
            src="/v8.jpeg"
            className="w-[350px] md:w-[400px] rounded-2xl shadow-2xl border-4 border-gray-700 hover:scale-105 transition duration-500"
            alt="V8 Engine"
          />
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="px-10 py-20 bg-[#0f172a]">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10 text-center">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Programming & Web Dev */}
          <div className="bg-[#111827] p-6 rounded-xl border border-gray-700 hover:border-cyan-500 transition">
            <h3 className="text-xl font-semibold mb-4 text-cyan-300">Programming & Web</h3>
            <div className="flex flex-wrap gap-2">
              {["Python", "HTML", "CSS", "JavaScript", "Flask", "Streamlit"].map((skill) => (
                <span key={skill} className="bg-gray-800 px-3 py-1 rounded-full text-sm text-gray-300 border border-gray-600">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Frameworks & Tools */}
          <div className="bg-[#111827] p-6 rounded-xl border border-gray-700 hover:border-cyan-500 transition">
            <h3 className="text-xl font-semibold mb-4 text-cyan-300">Frameworks & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {["React.js", "Node.js", "React Native", "Expo", "Git", "GitHub"].map((skill) => (
                <span key={skill} className="bg-gray-800 px-3 py-1 rounded-full text-sm text-gray-300 border border-gray-600">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Machine Learning & Data */}
          <div className="bg-[#111827] p-6 rounded-xl border border-gray-700 hover:border-cyan-500 transition">
            <h3 className="text-xl font-semibold mb-4 text-cyan-300">AI / ML & Databases</h3>
            <div className="flex flex-wrap gap-2">
              {["BERT", "Sentence-BERT", "NLP Pipelines", "MongoDB"].map((skill) => (
                <span key={skill} className="bg-gray-800 px-3 py-1 rounded-full text-sm text-gray-300 border border-gray-600">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-10 py-20 bg-[#0f172a]">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* AI Story Generator */}
          <div className="bg-[#111827] p-6 rounded-xl border border-gray-700 hover:border-cyan-500 transition flex flex-col h-full">
            <h3 className="text-xl font-semibold mb-2 text-white">AI Story Generator</h3>
            <p className="text-gray-400 mb-4 flex-grow">
              Interactive story generation system using LLMs and BERT-based emotion classification. Dynamically alters narrative flow based on detected emotional states.
            </p>
            <div className="flex gap-2 text-xs mb-4 flex-wrap">
              <span className="bg-cyan-900 text-cyan-200 px-2 py-1 rounded">Python</span>
              <span className="bg-cyan-900 text-cyan-200 px-2 py-1 rounded">BERT</span>
              <span className="bg-cyan-900 text-cyan-200 px-2 py-1 rounded">LLM</span>
            </div>
          </div>

          {/* Fraud Detection */}
          <div className="bg-[#111827] p-6 rounded-xl border border-gray-700 hover:border-cyan-500 transition flex flex-col h-full">
            <h3 className="text-xl font-semibold mb-2 text-white">Online Recruitment Fraud Detection</h3>
            <p className="text-gray-400 mb-4 flex-grow">
              ML-based system to identify fraudulent job postings. Uses Flask for real-time classification and BERT embeddings for semantic understanding.
            </p>
            <div className="flex gap-2 text-xs mb-4 flex-wrap">
              <span className="bg-cyan-900 text-cyan-200 px-2 py-1 rounded">Machine Learning</span>
              <span className="bg-cyan-900 text-cyan-200 px-2 py-1 rounded">Flask</span>
              <span className="bg-cyan-900 text-cyan-200 px-2 py-1 rounded">NLP</span>
            </div>
          </div>

          {/* Mynull App */}
          <div className="bg-[#111827] p-6 rounded-xl border border-gray-700 hover:border-cyan-500 transition flex flex-col h-full">
            <h3 className="text-xl font-semibold mb-2 text-white">Myntra Clone App</h3>
            <p className="text-gray-400 mb-4 flex-grow">
              Myntra-inspired mobile app built with Expo and React Native. Features reusable UI components, navigation flow, and cross-platform architecture.
            </p>
            <div className="flex gap-2 text-xs mb-4 flex-wrap">
              <span className="bg-cyan-900 text-cyan-200 px-2 py-1 rounded">React Native</span>
              <span className="bg-cyan-900 text-cyan-200 px-2 py-1 rounded">Expo</span>
              <span className="bg-cyan-900 text-cyan-200 px-2 py-1 rounded">Mobile</span>
            </div>
            <a
              href="https://myntra-iu7k6ccd0-jayanth797s-projects.vercel.app/"
              target="_blank"
              className="mt-auto bg-cyan-500 px-6 py-2 rounded-lg hover:bg-cyan-400 text-black font-semibold transition text-center"
            >
              View Live Demo
            </a>
          </div>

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
            <p className="text-gray-400 mt-2">
              Worked on backend systems, AI integrations, and API development.
            </p>
          </div>

          <div className="bg-[#111827] p-8 rounded-xl border border-gray-700">
            <h3 className="text-xl font-semibold">
              Java Full Stack Intern
            </h3>
            <p className="text-cyan-400">KodNest</p>
            <p className="text-gray-400 mt-2">
              Developed Java-based full-stack applications and strengthened DSA skills.
            </p>
          </div>

        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="px-10 py-20 bg-[#0f172a]">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10">
          Education
        </h2>

        <div className="space-y-8 max-w-4xl">
          {/* BE */}
          <div className="relative pl-8 border-l-2 border-cyan-500">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
            <h3 className="text-xl font-bold text-white">Bachelor of Engineering (CSE)</h3>
            <p className="text-cyan-400">GOVT. Engineering College, Mosalehosahalli, Hassan</p>
            <p className="text-gray-400 mt-1">Current CGPA: 8.1 | 2022 - 2026</p>
          </div>

          {/* PU */}
          <div className="relative pl-8 border-l-2 border-gray-700">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-700"></div>
            <h3 className="text-xl font-bold text-white">Higher Secondary Education (PCMB)</h3>
            <p className="text-cyan-400">Hassan Public PU College, Hassan</p>
            <p className="text-gray-400 mt-1">Percentage: 90.8% | 2022</p>
          </div>

          {/* SSLC */}
          <div className="relative pl-8 border-l-2 border-gray-700">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-700"></div>
            <h3 className="text-xl font-bold text-white">Secondary Education (SSLC)</h3>
            <p className="text-cyan-400">Vijaya School, Hassan</p>
            <p className="text-gray-400 mt-1">Percentage: 92.4% | 2020</p>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" className="px-10 py-20">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10">
          Achievements & Hackathons
        </h2>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
          <div className="bg-[#111827] p-6 rounded-xl border-l-4 border-cyan-500 hover:bg-[#1f2937] transition">
            <h3 className="text-lg font-bold text-white">Buildathon 2025</h3>
            <p className="text-gray-400 mt-1">
              Completed 24-Hour Hackathon developing <strong>Traffic Optimizer Web App</strong> integrated with real-time API data.
            </p>
            <p className="text-xs text-cyan-400 mt-2">CIT College, Gubbi</p>
          </div>

          <div className="bg-[#111827] p-6 rounded-xl border-l-4 border-purple-500 hover:bg-[#1f2937] transition">
            <h3 className="text-lg font-bold text-white">Tychoon Hackathon</h3>
            <p className="text-gray-400 mt-1">
              Participated in hackathon held by Tachyon Community, collaborating on innovative tech solutions.
            </p>
            <p className="text-xs text-purple-400 mt-2">PESCE Mandya</p>
          </div>

          <div className="bg-[#111827] p-6 rounded-xl border-l-4 border-blue-500 hover:bg-[#1f2937] transition">
            <h3 className="text-lg font-bold text-white">TCS Tech Bytes</h3>
            <p className="text-gray-400 mt-1">
              Participated in collaborating quiz, technological challenges, and workshops.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-10 py-20 bg-[#0f172a]">
        <h2 className="text-3xl font-bold text-cyan-400 mb-10 text-center">
          Get in Touch
        </h2>

        <div className="max-w-2xl mx-auto bg-[#111827] p-8 rounded-xl border border-gray-700">
          <form
            action="https://formspree.io/f/YOUR_FORM_ID"
            method="POST"
            className="flex flex-col gap-6"
          >
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block text-gray-400 mb-2">
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="w-full bg-[#1f2937] text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 transition"
                placeholder="Your Name"
              />
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-gray-400 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="w-full bg-[#1f2937] text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 transition"
                placeholder="your.email@example.com"
              />
            </div>

            {/* Message Input */}
            <div>
              <label htmlFor="message" className="block text-gray-400 mb-2">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                rows="5"
                required
                className="w-full bg-[#1f2937] text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-400 transition"
                placeholder="How can I help you?"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-cyan-500 text-black font-bold py-3 px-6 rounded-lg hover:bg-cyan-400 transition hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]"
            >
              Send Message
            </button>
          </form>

          {/* Backup Email Link */}
          <div className="mt-8 text-center text-gray-400">
            <p>
              Or email me directly at:{" "}
              <a
                href="mailto:puttegowdajy@gmail.com"
                className="text-cyan-400 hover:underline"
              >
                puttegowdajy@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
