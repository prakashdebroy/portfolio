import { useMotionScope } from '../lib/motion';

interface Internship {
  role: string;
  organization: string;
  period: string;
  location: string;
  focus: string[];
  highlights: string[];
}

const INTERNSHIPS: Internship[] = [
  {
    role: 'Summer Intern',
    organization: 'SPUWAC Unit, Intelligence Fusion & Strategic Operations (IFSO)',
    period: 'June 2026',
    location: 'Delhi · On-site',
    focus: ['Python', 'OSINT', 'Automation'],
    highlights: [
      'Processed 2,000+ Cyber Tipline Reports and built three Python automation tools, reducing manual processing effort by 70%.',
      'Developed IP and subscriber-detail-record cross-reference tools to support case verification and investigative workflows.',
      'Supported the Sahyog portal Close & Block workflow and jurisdictional routing across Delhi Police stations.',
    ],
  },
  {
    role: 'Summer Intern',
    organization: 'National Informatics Centre (NIC), MeitY',
    period: 'May – June 2026',
    location: 'Hybrid',
    focus: ['Spring Boot', 'PostgreSQL', 'RabbitMQ', 'React'],
    highlights: [
      'Co-built a bulk SMS and email management system for government taxpayer communications, now live on the Sanket platform.',
      'Contributed to nine Spring Boot microservices, event-driven messaging, authentication, OTP verification, and audit logging.',
    ],
  },
  {
    role: 'Summer Intern',
    organization: 'Directorate of Information Technology',
    period: 'July 2025',
    location: 'Agartala · On-site',
    focus: ['Burp Suite', 'SQLmap', 'Autopsy', 'Splunk'],
    highlights: [
      'Performed web application security testing and identified vulnerabilities.',
      'Conducted digital forensic investigations and analyzed security logs for anomalies.',
    ],
  },
];

export default function Experience() {
  const sectionRef = useMotionScope<HTMLElement>();

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="bg-[#050505] w-full text-white pt-14 md:pt-20 pb-20 md:pb-28 px-6 md:px-16 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end w-full gap-6 mb-12 md:mb-16">
          <div className="w-full lg:w-7/12">
            <span className="block text-[10px] md:text-[11px] uppercase tracking-[0.32em] text-gray-500 mb-3">
              Internship Experience
            </span>
            <h2
              data-reveal-lines
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.9] uppercase"
            >
              Experience
            </h2>
          </div>
          <p className="w-full lg:w-4/12 text-gray-400 text-sm md:text-base font-light leading-relaxed lg:text-right">
            Practical work across cyber investigations, government software systems, and digital
            forensics.
          </p>
        </div>

        <div className="flex flex-col border-t border-white/15">
          {INTERNSHIPS.map((internship, index) => (
            <article
              key={internship.organization}
              data-reveal="up"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-9 md:py-12 border-b border-white/15"
            >
              <div className="lg:col-span-5">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
                  0{index + 1} · {internship.period}
                </p>
                <h3 className="text-2xl md:text-3xl font-black tracking-tight leading-tight mb-2">
                  {internship.organization}
                </h3>
                <p className="text-sm text-gray-400">
                  {internship.role} · {internship.location}
                </p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {internship.focus.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 border border-white/10 text-[10px] font-mono uppercase tracking-wider text-gray-400"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="lg:col-span-7 space-y-3 text-gray-300 text-sm md:text-base font-light leading-relaxed">
                {internship.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
