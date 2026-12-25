import { SectionHeading } from './ui/SectionHeading';
import { AnimatedSection } from './ui/AnimatedSection';
import { EXPERIENCES } from '../data/experience';
import { PROJECTS } from '../data/projects';

const HIGHLIGHTS = [
  { label: 'Frontend & Mobile', value: 'React.js · JavaScript · TypeScript · React Native · Expo' },
  { label: 'Backend', value: 'Node.js · Express.js · Python · REST APIs' },
  { label: 'Databases', value: 'MongoDB · SQL · MySQL · SQLite · Oracle' },
  { label: 'AI & GenAI', value: 'Groq · Llama 3.3 · LLM API Integration · Prompt Eng.' },
  { label: 'Blockchain project', value: 'Solidity (ERC-1155) · Hardhat · IPFS' },
];

const STATS = [
  { value: EXPERIENCES.filter((job) => job.current).length, label: 'Current roles' },
  { value: new Set(EXPERIENCES.map((job) => job.company)).size, label: 'Companies' },
  { value: PROJECTS.length, label: 'Projects Featured' },
  { value: EXPERIENCES.filter((job) => job.type === 'internship' && !job.current).length, label: 'Past internships' },
];

const About = () => {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading
          index="01"
          label="About"
          title="Engineering, end to end"
        />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Lead */}
          <div className="lg:col-span-7">
            <AnimatedSection delay={0.1}>
              <p className="font-serif text-2xl sm:text-3xl leading-[1.4] text-text-primary mb-8">
                I build full-stack web and mobile applications with{' '}
                <span className="italic text-accent-mint">React.js</span>,{' '}
                <span className="italic text-accent-mint">React Native</span>, and{' '}
                <span className="italic text-accent-mint">Node.js</span>.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="space-y-5 text-body text-text-secondary leading-relaxed max-w-2xl">
                <p>
                  I'm a Software Developer with a Bachelor of Engineering in Information Technology.
                  I completed my degree in July 2026.
                </p>
                <p>
                  I work full-time as a Software Developer Intern at{' '}
                  <span className="text-text-primary">Glaze Rocks Pvt. Ltd.</span> and part-time
                  as an AI Full Stack Developer at{' '}
                  <span className="text-text-primary">Guru AI Technologies</span>, where I work remotely.
                </p>
                <p>
                  At Climekare Sustainability, I developed REST APIs, implemented authentication,
                  and designed MongoDB schemas. At Athena Automation, I built responsive mobile
                  interfaces with React Native. I also enjoy building backend services with
                  Node.js and Express.js.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-border">
                {STATS.map((stat) => (
                  <div key={stat.label} className="p-4 rounded-xl bg-bg-surface/40 border border-border/60">
                    <div className="font-serif text-3xl sm:text-4xl text-text-primary">{stat.value}</div>
                    <div className="font-mono text-label uppercase text-text-muted mt-1.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Technical highlights rail */}
          <div className="lg:col-span-5">
            <AnimatedSection delay={0.25} direction="left">
              <div className="p-6 sm:p-8 rounded-2xl bg-bg-surface/50 border border-border lg:sticky lg:top-28">
                <p className="font-mono text-label uppercase tracking-[0.2em] text-text-muted mb-5 pb-3 border-b border-border/60">
                  Technical Focus
                </p>
                <dl className="space-y-4">
                  {HIGHLIGHTS.map((item) => (
                    <div key={item.label} className="pb-4 last:pb-0 border-b last:border-b-0 border-border/40 group">
                      <dt className="font-mono text-label uppercase text-accent-mint mb-1">
                        {item.label}
                      </dt>
                      <dd className="text-caption text-text-secondary leading-relaxed group-hover:text-text-primary transition-colors duration-300">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
