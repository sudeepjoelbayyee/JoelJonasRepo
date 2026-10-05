import { ArrowUpRight } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ButtonLink } from '@/components/ui/Button';
import { howWeWorkPrinciples } from '@/data/content';

import sudeepJoelImage from '@/data/Images/sudeep_joel.jpg';
import sushanthJonasImage from '@/data/Images/sushanth_jonas.jpg';

export function AboutPage() {
  return (
    <>
      <Seo
        title="About | Joel & Jonas"
        description="Joel & Jonas was built by brothers Sudeep Joel and Sushanth Jonas around a simple idea: strong digital work happens when creative thinking and growth strategy are developed together."
      />

      <section className="pt-40 lg:pt-52 pb-24 lg:pb-32 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <Eyebrow>About</Eyebrow>
          </Reveal>

          <Reveal delay={1}>
            <h1 className="mt-8 text-display-xl font-display text-ink-900 text-balance max-w-5xl">
              Two brothers. Two disciplines.{' '}
              <span className="italic text-ink-500">One digital team.</span>
            </h1>
          </Reveal>

          <Reveal delay={2}>
            <p className="mt-8 text-lg lg:text-xl text-ink-500 leading-relaxed max-w-3xl">
              Joel & Jonas was built by brothers Sudeep Joel and Sushanth Jonas around a simple
              idea: strong digital work happens when creative thinking and growth strategy are
              developed together.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream-50 border-t border-ink-100">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            <Reveal>
              <FounderCard
                name="Sudeep Joel"
                role="Creative & Production"
                bio="Sudeep Joel leads the creative and production side of Joel & Jonas. His work centers on video editing, visual storytelling, and cinematic storytelling — crafting content that is both visually compelling and emotionally resonant. From creative development to content production, he brings a cinematic sensibility to digital media, ensuring every piece of content is built with intention and a strong visual identity."
                imageUrl={sudeepJoelImage}
                imageAlt="Portrait of Sudeep Joel, Creative & Production"
                skills={[
                  'Video Editing',
                  'Visual Storytelling',
                  'Cinematic Storytelling',
                  'Creative Development',
                  'Content Production',
                ]}
              />
            </Reveal>

            <Reveal delay={1}>
              <FounderCard
                name="Sushanth Jonas"
                role="Digital Strategy & Growth"
                bio="Sushanth Jonas leads the digital strategy and growth side of Joel & Jonas. His work spans YouTube strategy, SEO, social media, audience development, analytics, and digital strategy. He brings a data-driven approach to content — using performance insights to guide creative decisions, optimize publishing, and build engaged audiences across platforms. His focus on content optimization and partnerships ensures that creative work reaches the right people effectively."
                imageUrl={sushanthJonasImage}
                imageAlt="Portrait of Sushanth Jonas, Digital Strategy & Growth"
                skills={[
                  'YouTube Strategy',
                  'SEO',
                  'Social Media',
                  'Audience Development',
                  'Analytics',
                  'Digital Strategy',
                  'Content Optimization',
                  'Partnerships',
                ]}
              />
            </Reveal>

          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-ink-950 text-cream-50 grain">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

            <div className="lg:col-span-4">
              <Reveal>
                <Eyebrow dark>Our Story</Eyebrow>

                <h2 className="mt-6 font-display text-display-md text-cream-50">
                  How we got here.
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-8 space-y-8">
              {[
                'We started by building our own digital media platform.',
                'What began as a creative project grew into a global digital audience and taught us that successful content requires both creative execution and strategic distribution.',
                'Joel developed the creative side.',
                'Sushanth developed the digital and growth side.',
                'Joel & Jonas was created to bring those capabilities to organizations beyond our own platform.',
              ].map((para, i) => (
                <Reveal
                  key={i}
                  delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
                >
                  <p className="text-xl lg:text-2xl font-display text-ink-200 leading-relaxed">
                    {para}
                  </p>
                </Reveal>
              ))}
            </div>

          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">

          <SectionHeading
            eyebrow="How we work"
            title={<>Principles that guide every engagement.</>}
          />

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-ink-100">
            {howWeWorkPrinciples.map((p, i) => (
              <Reveal
                key={p.title}
                delay={((i % 5) + 1) as 1 | 2 | 3 | 4 | 5}
              >
                <div className="bg-cream-50 p-8 lg:p-10 h-full">

                  <span className="font-mono text-sm text-ink-300">
                    {String(i + 1).padStart(2, '0')}
                  </span>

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

      <section className="py-24 lg:py-32 bg-cream-100 border-t border-ink-100">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>

            <h2 className="text-display-sm font-display text-ink-900 text-balance">
              Let's talk about your goals.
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

interface FounderCardProps {
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  imageAlt: string;
  skills: string[];
}

function FounderCard({
  name,
  role,
  bio,
  imageUrl,
  imageAlt,
  skills,
}: FounderCardProps) {
  return (
    <div className="group">

      <div className="relative aspect-[4/5] bg-ink-100 overflow-hidden">
        <img
          src={imageUrl}
          alt={imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="mt-6">

        <h3 className="font-display text-2xl lg:text-3xl text-ink-900">
          {name}
        </h3>

        <p className="mt-2 text-sm font-mono uppercase tracking-[0.15em] text-ink-400">
          {role}
        </p>

        <p className="mt-6 text-base text-ink-500 leading-relaxed">
          {bio}
        </p>

        <div className="mt-8">

          <p className="text-xs font-mono uppercase tracking-[0.15em] text-ink-400 mb-3">
            Focus areas
          </p>

          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span
                key={s}
                className="px-3 py-1 text-sm border border-ink-200 text-ink-600"
              >
                {s}
              </span>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}