import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import {
  capabilities,
  principles,
  engagementModels,
  industries,
  processSteps,
} from '@/data/content';

export function HomePage() {
  return (
    <>
      <Seo
        title="Joel & Jonas | Digital Media & Growth"
        description="Joel & Jonas is an independent digital media and growth team combining creative production, YouTube, social media, content strategy and audience growth."
      />
      <Hero />
      <Positioning />
      <CapabilitiesSection />
      <Differentiator />
      <JgiPreview />
      <WhyUs />
      <EngagementModels />
      <Industries />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-cream-50 pt-32 pb-16 lg:pb-24">
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/586414/pexels-photo-586414.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="Dramatic light and shadows cast through window blinds"
          className="w-full h-full object-cover opacity-55"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream-50/40 via-cream-50/60 to-cream-50" />
      </div>

      <div className="relative max-w-8xl mx-auto px-6 lg:px-12 w-full">
        <Reveal>
          <Eyebrow>Joel & Jonas</Eyebrow>
        </Reveal>

        <Reveal delay={1}>
          <h1 className="mt-8 text-display-2xl font-display text-ink-900 leading-[0.95] text-balance max-w-6xl">
            Creative Thinking.
            <br />
            Digital Growth.
            <br />
            <span className="italic text-ink-700">One Team.</span>
          </h1>
        </Reveal>

        <div className="mt-10 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <Reveal delay={2} className="lg:col-span-6">
            <p className="text-lg lg:text-xl text-ink-500 leading-relaxed max-w-xl">
              We are an independent digital media and growth team helping organizations build,
              manage and grow their digital presence through creative content, YouTube, social
              media and data-driven strategy.
            </p>
          </Reveal>

          <Reveal delay={3} className="lg:col-span-6 flex flex-col sm:flex-row gap-3 lg:justify-end">
            <ButtonLink to="/work" variant="primary">
              View Our Work
              <ArrowRight className="w-4 h-4" />
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline">
              Start a Conversation
              <ArrowUpRight className="w-4 h-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal delay={4}>
          <div className="mt-16 lg:mt-24 pt-8 border-t border-ink-100 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-12">
            <p className="text-sm text-ink-500 font-medium">
              Founded by <span className="text-ink-900">Sudeep Joel</span> &{' '}
              <span className="text-ink-900">Sushanth Jonas</span>
            </p>
            <span className="hidden sm:block w-px h-4 bg-ink-200" />
            <p className="text-sm text-ink-500">
              Creators and operators behind a{' '}
              <span className="text-ink-900 font-medium">380K+ subscriber</span> digital media
              platform.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Positioning() {
  return (
    <section className="py-24 lg:py-40 bg-cream-50 border-t border-ink-100">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Positioning"
              title={
                <>
                  Creative and growth,{' '}
                  <span className="italic text-ink-500">working together.</span>
                </>
              }
            />
          </div>
          <div className="lg:col-span-7 lg:pt-4">
            <Reveal delay={1}>
              <p className="text-lg lg:text-xl text-ink-500 leading-relaxed">
                Great digital work sits between strong creative execution and smart distribution.
                Joel & Jonas brings both sides together — from concept and production to publishing,
                audience development, analytics and optimization.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 lg:mt-32">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2 lg:gap-4 justify-start">
              {processSteps.map((step, i) => (
                <div key={step} className="flex items-center gap-2 lg:gap-4">
                  <span className="font-display text-2xl lg:text-4xl text-ink-900 whitespace-nowrap">
                    {step}
                  </span>
                  {i < processSteps.length - 1 && (
                    <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 text-ink-300 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section className="py-24 lg:py-40 bg-ink-950 text-cream-50 grain">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              A focused combination of{' '}
              <span className="italic text-ink-400">creative production</span> and{' '}
              <span className="italic text-ink-400">digital growth.</span>
            </>
          }
          description="Four interconnected capabilities, handled by one integrated team."
          dark
        />

        <div className="mt-20 lg:mt-32 grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-800">
          {capabilities.map((cap, i) => (
            <Reveal key={cap.number} delay={(i % 2) + 1 as 1 | 2}>
              <div className="group bg-ink-950 p-8 lg:p-12 h-full transition-colors duration-500 hover:bg-ink-900">
                <div className="flex items-start justify-between mb-8">
                  <span className="font-mono text-sm text-ink-500">{cap.number}</span>
                  <ArrowUpRight className="w-5 h-5 text-ink-600 group-hover:text-cream-50 group-hover:rotate-12 transition-all duration-500" />
                </div>
                <h3 className="font-display text-2xl lg:text-3xl text-cream-50 mb-4">
                  {cap.title}
                </h3>
                <p className="text-ink-400 leading-relaxed mb-8 text-base">
                  {cap.description}
                </p>
                <ul className="space-y-2.5">
                  {cap.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-center gap-3 text-sm text-ink-300"
                    >
                      <span className="w-1 h-1 bg-ink-600 group-hover:bg-ink-300 transition-colors duration-500 rounded-full shrink-0" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


function Differentiator() {
  return (
    <section className="py-24 lg:py-40 bg-cream-50">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="text-center">
            <Eyebrow className="justify-center">
              Differentiator
            </Eyebrow>

            <h2 className="mt-6 text-display-lg font-display text-ink-900 text-balance">
              One team.{' '}
              <span className="italic text-ink-500">
                Two disciplines.
              </span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-20 lg:mt-32 grid grid-cols-1 lg:grid-cols-2 gap-px bg-ink-100 relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-ink-200 -translate-x-1/2 z-10" />

          {/* Sudeep Joel */}
          <Reveal>
            <div className="group bg-cream-50 h-full">
              <div className="relative aspect-[4/5] bg-ink-100 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/40056494/pexels-photo-40056494.jpeg"
                  alt="Portrait representing Sudeep Joel, Creative and Production Lead"
                  className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-10 lg:p-16">
                <h3 className="font-display text-3xl lg:text-4xl text-ink-900">
                  Sudeep Joel
                </h3>

                <p className="mt-2 text-sm font-mono uppercase tracking-[0.15em] text-ink-400">
                  Creative &amp; Production
                </p>

                <p className="mt-8 text-lg text-ink-500 leading-relaxed">
                  Joel leads the creative side — video editing, visual
                  storytelling, cinematic treatment, creative development
                  and content production.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Sushanth Jonas */}
          <Reveal delay={1}>
            <div className="group bg-cream-50 h-full">
              <div className="relative aspect-[4/5] bg-ink-100 overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/40057108/pexels-photo-40057108.png"
                  alt="Portrait representing Sushanth Jonas, Digital Strategy and Growth Lead"
                  className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-10 lg:p-16">
                <h3 className="font-display text-3xl lg:text-4xl text-ink-900">
                  Sushanth Jonas
                </h3>

                <p className="mt-2 text-sm font-mono uppercase tracking-[0.15em] text-ink-400">
                  Digital Strategy &amp; Growth
                </p>

                <p className="mt-8 text-lg text-ink-500 leading-relaxed">
                  Sushanth leads the strategic and digital side — YouTube,
                  SEO, social media, analytics, audience development and
                  digital growth.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div className="mt-16 lg:mt-24 text-center max-w-3xl mx-auto">
            <p className="text-xl lg:text-2xl font-display text-ink-700 leading-relaxed text-balance">
              Together, they connect creative execution with digital strategy,
              allowing content to move from idea to execution to measurement
              without fragmented ownership.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


function JgiPreview() {
  const highlights = [
    '380K+ YouTube subscribers',
    'Global audience',
    'Multi-platform presence',
    'Content production',
    'YouTube strategy',
    'Audience development',
    'Analytics',
    'Partnerships',
  ];

  return (
    <section className="py-24 lg:py-40 bg-ink-950 text-cream-50 grain overflow-hidden">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <Reveal>
          <Eyebrow dark>Case Study</Eyebrow>
          <h2 className="mt-6 text-display-lg font-display text-cream-50">
            Built in the <span className="italic text-ink-400">real world.</span>
          </h2>
        </Reveal>

        <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <Reveal delay={1} className="lg:col-span-7">
            <div className="relative aspect-[16/10] bg-ink-800 overflow-hidden">
              <img
                src="https://images.pexels.com/photos/11063289/pexels-photo-11063289.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200"
                alt="Professional video editing workspace with monitors in a studio"
                className="w-full h-full object-cover opacity-70"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-300 mb-2">
                  Joel's Gospel Inspirations
                </p>
                <h3 className="font-display text-2xl lg:text-4xl text-cream-50 leading-tight">
                  Building a 380K+ subscriber digital media platform
                </h3>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <Reveal delay={2}>
              <p className="text-lg text-ink-300 leading-relaxed">
                Joel's Gospel Inspirations is a faith-based digital media platform built and
                operated by the same two founders behind Joel & Jonas.
              </p>
              <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-sm text-ink-200">
                    <span className="w-1.5 h-1.5 bg-ink-500 rounded-full shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={3}>
              <Link
                to="/work/jgi"
                className="mt-10 inline-flex items-center gap-2 text-cream-50 font-medium border-b border-ink-600 hover:border-cream-50 transition-colors duration-300 pb-1"
              >
                View Case Study
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-24 lg:py-40 bg-cream-50">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Why work with us"
          title={<>Why work with us?</>}
        />

        <div className="mt-20 lg:mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-ink-100">
          {principles.map((p, i) => (
            <Reveal key={p.number} delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5}>
              <div className="bg-cream-50 p-8 lg:p-10 h-full">
                <span className="font-mono text-sm text-ink-300">{p.number}</span>
                <h3 className="mt-6 font-display text-xl lg:text-2xl text-ink-900">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm text-ink-500 leading-relaxed">
                  {p.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EngagementModels() {
  return (
    <section className="py-24 lg:py-40 bg-cream-100 border-y border-ink-100">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Engagement Models"
          title={<>Built for long-term partnerships.</>}
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {engagementModels.map((model, i) => (
            <Reveal key={model.title} delay={(i + 1) as 1 | 2 | 3 | 4}>
              <div className="group p-8 lg:p-10 bg-cream-50 border border-ink-100 hover:border-ink-900 transition-colors duration-500 h-full">
                <h3 className="font-display text-xl lg:text-2xl text-ink-900">
                  {model.title}
                </h3>
                <p className="mt-4 text-sm text-ink-500 leading-relaxed">
                  {model.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={2}>
          <div className="mt-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-8 border-t border-ink-200">
            <p className="text-base text-ink-500 max-w-lg">
              Engagements are customized around objectives, scope and duration.
            </p>
            <ButtonLink to="/contact" variant="primary">
              Discuss an Engagement
              <ArrowRight className="w-4 h-4" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="py-24 lg:py-40 bg-cream-50">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Industries"
          title={<>Built for ambitious organizations.</>}
        />

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-100">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="group bg-cream-50 p-10 lg:p-12 h-full hover:bg-cream-100 transition-colors duration-500">
                <h3 className="font-display text-xl lg:text-2xl text-ink-900 group-hover:translate-x-1 transition-transform duration-500">
                  {ind.title}
                </h3>
                <p className="mt-3 text-sm text-ink-500">{ind.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={2}>
          <p className="mt-16 text-lg lg:text-xl text-ink-500 leading-relaxed max-w-4xl">
            Our experience spans industries, but our approach remains the same: understand the
            audience, create meaningful content, distribute it effectively and use data to improve.
          </p>
        </Reveal>
      </div>
    </section>
  );
}


function FinalCta() {
  return (
    <section className="py-24 lg:py-40 bg-ink-950 text-cream-50 grain">
      <div className="max-w-8xl mx-auto px-6 lg:px-12">
        <Reveal>
          <div className="text-center">
            <Eyebrow dark className="justify-center">
              Let's Talk
            </Eyebrow>

            <h2 className="mt-8 text-display-xl font-display text-cream-50 text-balance max-w-4xl mx-auto">
              Let's build something{' '}
              <span className="italic text-ink-400">
                meaningful.
              </span>
            </h2>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <p className="mt-8 text-lg lg:text-xl text-ink-300 leading-relaxed max-w-2xl mx-auto text-center">
            Whether you are looking for a long-term digital media partner,
            creative support, YouTube growth, social strategy or a specialized
            external team, we'd love to hear what you're building.
          </p>
        </Reveal>

        <Reveal delay={2}>
          <div className="mt-12 flex flex-col items-center gap-5">
            <a
              href="mailto:collabs.joelsgospel@gmail.com"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-cream-50 text-ink-950 text-sm font-medium tracking-wide hover:bg-cream-100 transition-colors duration-300"
            >
              collabs.joelsgospel@gmail.com

              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <p className="text-sm text-ink-400">
              For collaborations and business enquiries.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

