import { useMotionScope } from '../lib/motion';

const ACHIEVEMENTS = [
  {
    title: 'MeitY & IIM Calcutta National Hackathon',
    detail: '1st place · Systems & Security track · 500+ teams',
  },
  {
    title: 'C3iHub National CTF · IIT Kanpur',
    detail: 'Finalist · Top 24 of 9,000+ registrations',
  },
  {
    title: 'NFSU Inter-Campus Capture The Flag',
    detail: 'Top 15 among competing teams',
  },
  {
    title: 'Ideate for India',
    detail: 'Top 50 in India · NITI Aayog and Intel · 2020',
  },
];

export default function Awards() {
  const sectionRef = useMotionScope<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="awards"
      className="bg-[#050505] text-white py-16 md:py-24 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 md:mb-14">
          <span className="block text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-500 mb-3">
            Recognition
          </span>
          <h2
            data-reveal-lines
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter leading-[0.9] uppercase"
          >
            Achievements
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {ACHIEVEMENTS.map((achievement, index) => (
            <article
              key={achievement.title}
              data-reveal="up"
              className="border border-white/10 bg-white/[0.035] p-6 md:p-8 min-h-44 flex flex-col justify-between hover:bg-white/[0.07] transition-colors duration-300"
            >
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)]">
                0{index + 1}
              </span>
              <div className="pt-8">
                <h3 className="text-xl md:text-2xl font-bold text-white leading-snug mb-2">
                  {achievement.title}
                </h3>
                <p className="text-sm text-gray-400 font-light">{achievement.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
