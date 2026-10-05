import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { capabilities, capabilityFlow } from '@/data/content';

const leaderInfo: Record<string, { name: string; role: string }> = {
  'Creative Production': { name: 'Sudeep Joel', role: 'Creative & Production' },
  'Content & YouTube': { name: 'Sushanth Jonas', role: 'Digital Strategy & Growth' },
  'Social & Digital': { name: 'Sushanth Jonas', role: 'Digital Strategy & Growth' },
  'Analytics & Growth': { name: 'Sushanth Jonas', role: 'Digital Strategy & Growth' },
};

const overlapInfo: Record<string, string> = {
  'Creative Production': 'Creative output is shaped by distribution strategy from the start.',
  'Content & YouTube': 'Creative and strategic decisions are made together for every video.',
  'Social & Digital': 'Creative formats are designed for each platform, guided by audience data.',
  'Analytics & Growth': 'Insights loop back into creative development and content planning.',
};

const heroImages: Record<string, string> = {
  'Creative Production': 'https://images.pexels.com/photos/11063289/pexels-photo-11063289.jpeg?auto=compress&cs=tinysrgb&h=500&w=800',
  'Content & YouTube': 'https://images.pexels.com/photos/34037222/pexels-photo-34037222.jpeg?auto=compress&cs=tinysrgb&h=500&w=800',
  'Social & Digital': 'https://images.pexels.com/photos/29100774/pexels-photo-29100774.jpeg?auto=compress&cs=tinysrgb&h=500&w=800',
  'Analytics & Growth': 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&h=500&w=800',
};

export function CapabilitiesPage() {
  return (
    <>
      <Seo
        title="Capabilities | Joel & Jonas"
        description="Creative production, content and YouTube strategy, social and digital management, and analytics-driven audience growth — all in one focused team."
      />
      <section className="pt-40 lg:pt-52 pb-24 lg:pb-32 bg-ink-950 text-cream-50 grain">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <Eyebrow dark>Capabilities</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-8 text-display-xl font-display text-cream-50 text-balance max-w-5xl">
              Digital media, built across{' '}
              <span className="italic text-ink-400">creative and growth.</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-8 text-lg lg:text-xl text-ink-300 leading-relaxed max-w-3xl">
              Joel & Jonas combines creative production, content strategy, digital platform
              management and audience growth in one focused team.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 space-y-32 lg:space-y-48">
          {capabilities.map((cap, i) => {
            const leader = leaderInfo[cap.title];
            const isReversed = i % 2 === 1;

            return (
              <div key={cap.number} id={cap.title.toLowerCase().replace(/[^a-z]+/g, '-')}>
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 ${isReversed ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  <Reveal className="lg:col-span-6">
                    <div className="relative aspect-[4/3] bg-ink-100 overflow-hidden">
                      <img
                        src={heroImages[cap.title]}
                        alt={`${cap.title} visual example`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </Reveal>

                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <Reveal>
                      <div className="flex items-center gap-4 mb-6">
                        <span className="font-mono text-sm text-ink-300">{cap.number}</span>
                        <span className="w-12 h-px bg-ink-200" />
                      </div>
                    </Reveal>
                    <Reveal delay={1}>
                      <h2 className="font-display text-display-sm text-ink-900">{cap.title}</h2>
                    </Reveal>
                    <Reveal delay={2}>
                      <p className="mt-6 text-lg text-ink-500 leading-relaxed">
                        {cap.description}
                      </p>
                    </Reveal>

                    <Reveal delay={3}>
                      <div className="mt-8">
                        <p className="text-xs font-mono uppercase tracking-[0.15em] text-ink-400 mb-4">
                          Services
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {cap.services.map((s) => (
                            <span
                              key={s}
                              className="px-3.5 py-1.5 text-sm border border-ink-200 text-ink-600"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Reveal>

                    <Reveal delay={4}>
                      <div className="mt-8 pt-8 border-t border-ink-100">
                        <p className="text-xs font-mono uppercase tracking-[0.15em] text-ink-400 mb-2">
                          Led by
                        </p>
                        <p className="text-base text-ink-900 font-medium">{leader.name}</p>
                        <p className="text-sm text-ink-500">{leader.role}</p>
                      </div>
                    </Reveal>

                    <Reveal delay={5}>
                      <div className="mt-6 p-5 bg-cream-100 border border-ink-100">
                        <p className="text-xs font-mono uppercase tracking-[0.15em] text-ink-400 mb-2">
                          Where disciplines overlap
                        </p>
                        <p className="text-sm text-ink-600 leading-relaxed">
                          {overlapInfo[cap.title]}
                        </p>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-ink-950 text-cream-50 grain">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <SectionHeading
            eyebrow="How it connects"
            title={<>How the capabilities connect</>}
            dark
          />
          <div className="mt-20">
            <Reveal>
              <div className="flex flex-wrap items-center gap-3 lg:gap-5">
                {capabilityFlow.map((step, i) => (
                  <div key={step} className="flex items-center gap-3 lg:gap-5">
                    <span className="font-display text-xl lg:text-3xl text-cream-50 whitespace-nowrap">
                      {step}
                    </span>
                    {i < capabilityFlow.length - 1 && (
                      <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 text-ink-600 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <h2 className="text-display-sm font-display text-ink-900 text-balance">
              Ready to explore working together?
            </h2>
            <div className="mt-10 flex justify-center">
              <ButtonLink to="/contact" variant="primary">
                Start a Conversation
                <ArrowUpRight className="w-4 h-4" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
