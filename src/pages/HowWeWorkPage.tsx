import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { engagementModels, workflowSteps } from '@/data/content';

const collaborators = [
  'Internal marketing teams',
  'Creative departments',
  'Digital teams',
  'Brand teams',
  'Founders',
  'Producers',
  'Marketing leaders',
];

export function HowWeWorkPage() {
  return (
    <>
      <Seo
        title="How We Work | Joel & Jonas"
        description="Joel & Jonas works as an external digital media and growth team — integrating with your organization through project, retainer, long-term contract, or embedded partnership engagements."
      />
      <section className="pt-40 lg:pt-52 pb-24 lg:pb-32 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <Eyebrow>How We Work</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-8 text-display-xl font-display text-ink-900 text-balance max-w-5xl">
              An external team that works like an{' '}
              <span className="italic text-ink-500">extension of yours.</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-8 text-lg lg:text-xl text-ink-500 leading-relaxed max-w-3xl">
              Joel & Jonas integrates directly into your organization — working alongside your
              people, processes and goals to build and grow your digital presence.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream-100 border-y border-ink-100">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400 mb-12">
              Who we work with
            </p>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            {collaborators.map((c, i) => (
              <Reveal key={c} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                <span className="px-5 py-3 text-base lg:text-lg font-display text-ink-900 border border-ink-200 bg-cream-50 hover:border-ink-900 transition-colors duration-300">
                  {c}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <SectionHeading
            eyebrow="Engagement Models"
            title={<>Four ways to work together.</>}
            description="Every engagement is tailored to your objectives, scope and duration."
          />
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
            {engagementModels.map((model, i) => (
              <Reveal key={model.title} delay={((i % 2) + 1) as 1 | 2}>
                <div className="group p-10 lg:p-14 bg-cream-100 border border-ink-100 hover:border-ink-900 transition-colors duration-500 h-full">
                  <div className="flex items-start justify-between">
                    <h3 className="font-display text-2xl lg:text-3xl text-ink-900">
                      {model.title}
                    </h3>
                    <span className="font-mono text-sm text-ink-300">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-4 text-base text-ink-500 leading-relaxed">
                    {model.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-ink-950 text-cream-50 grain">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <SectionHeading
            eyebrow="Workflow"
            title={<>How an engagement flows.</>}
            dark
          />
          <div className="mt-20 lg:mt-24">
            <div className="space-y-px bg-ink-800">
              {workflowSteps.map((step, i) => (
                <Reveal key={step.number}>
                  <div className="group bg-ink-950 hover:bg-ink-900 transition-colors duration-500">
                    <div className="flex items-center gap-8 lg:gap-16 p-8 lg:p-12">
                      <span className="font-mono text-2xl lg:text-4xl text-ink-500 group-hover:text-ink-300 transition-colors duration-500 w-16 shrink-0">
                        {step.number}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-display text-2xl lg:text-3xl text-cream-50">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-base text-ink-400">{step.description}</p>
                      </div>
                      {i < workflowSteps.length - 1 && (
                        <ArrowRight className="w-5 h-5 text-ink-600 hidden lg:block" />
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <h2 className="text-display-md font-display text-ink-900 text-balance max-w-3xl mx-auto">
              Let's explore how we can work together.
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
