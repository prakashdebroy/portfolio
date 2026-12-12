import { useMotionScope } from '../lib/motion';

const PROJECTS = [
  {
    name: 'MAYASEC',
    subtitle: 'ML Behavioral Monitoring & Deception Platform',
    description:
      'A multi-protocol SSH/HTTP honeypot that captured 10,000+ events, with an Ollama-powered scoring workflow that reduced manual review by 20+ hours per week.',
    specs: ['Python', 'Flask', 'Docker', 'Scikit-learn', 'Ollama'],
  },
  {
    name: 'JARVIS',
    subtitle: 'AI Voice Assistant',
    description:
      'A Python voice assistant integrating Google Gemini with speech recognition and speech synthesis for natural-language interaction and task automation.',
    specs: ['Python', 'Gemini', 'Speech Recognition', 'pyttsx3'],
  },
  {
    name: 'IoT-Based ECG Monitoring & Analysis System',
    subtitle: 'Connected Health Monitoring',
    description:
      'An ESP32- and AD8232-based ECG monitor for real-time signal acquisition, cloud streaming, and waveform visualization.',
    specs: ['ESP32', 'AD8232', 'IoT', 'Signal Processing', 'Cloud Storage'],
  },
];

export default function Project() {
  const sectionRef = useMotionScope<HTMLDivElement>();

  return (
    <section
      ref={sectionRef}
      id="project"
      className="bg-[#050505] w-full text-white pt-10 md:pt-20 pb-24 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12 md:mb-16">
          <div className="w-full lg:w-7/12">
            <span className="block text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-500 mb-3">
              Selected work
            </span>
            <h2
              data-reveal-lines
              className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.9] uppercase"
            >
              Projects
            </h2>
          </div>
          <p
            data-reveal-group
            className="w-full lg:w-4/12 text-gray-300 text-sm md:text-base font-light leading-relaxed"
          >
            Security research, AI-powered applications, and connected health technology.
          </p>
        </div>

        <div className="flex flex-col border-t border-white/15">
          {PROJECTS.map((project, index) => (
            <article
              key={project.name}
              data-reveal="up"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-9 md:py-12 border-b border-white/15"
            >
              <div className="lg:col-span-5">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                  0{index + 1}
                </span>
                <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight mt-4 mb-2">
                  {project.name}
                </h3>
                <p className="text-sm text-gray-400">{project.subtitle}</p>
              </div>
              <div className="lg:col-span-7">
                <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.specs.map((spec) => (
                    <span
                      key={spec}
                      className="px-2.5 py-1 border border-white/10 text-[10px] font-mono uppercase tracking-wider text-gray-400"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 pt-8 flex justify-center">
          <a
            href="https://github.com/prakashdebroy/"
            target="_blank"
            rel="noopener noreferrer"
            className="group cursor-pointer px-8 py-3.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] text-black font-bold text-xs md:text-sm uppercase tracking-[0.16em] hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)] transition-colors inline-flex items-center gap-3 shadow-[0_0_28px_-6px_var(--accent)] whitespace-nowrap"
          >
            More on GitHub
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
