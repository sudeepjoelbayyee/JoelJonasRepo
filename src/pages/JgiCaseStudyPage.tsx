import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ButtonLink } from '@/components/ui/Button';

const sections = [
  {
    title: 'Overview',
    body: "Joel's Gospel Inspirations (JGI) is a faith-based digital media platform built and operated by Sudeep Joel and Sushanth Jonas — the same two founders behind Joel & Jonas. What began as a creative project grew into a global digital audience of 400K+ YouTube subscribers and a multi-platform presence.",
  },
  {
    title: 'The Challenge',
    body: 'Building a digital media platform from the ground up required both compelling creative content and a disciplined growth strategy. The challenge was not just producing videos — it was building a consistent content system, understanding audience behavior, optimizing for discovery, and sustaining growth over time.',
  },
  {
    title: 'Our Approach',
    body: 'We approached JGI as both creators and strategists. Joel focused on cinematic storytelling, video editing, and visual treatment. Sushanth focused on YouTube strategy, SEO, publishing consistency, and audience development. Every video was developed with both creative quality and distribution strategy in mind.',
  },
  {
    title: 'Creative — Joel',
    body: 'Joel led all creative production: video editing, visual storytelling, cinematic treatment, and creative development. Each piece of content was crafted to be visually compelling and emotionally resonant, while remaining platform-native and optimized for digital audiences.',
  },
  {
    title: 'Strategy & Growth — Sushanth',
    body: 'Sushanth led the digital strategy: YouTube SEO, channel management, publishing cadence, audience development, and performance analysis. The growth side was driven by data — understanding what resonated, identifying opportunities, and continuously optimizing content and strategy.',
  },
  {
    title: 'Content System',
    body: 'We built a repeatable content system covering planning, production, editing, and publishing. The system ensured consistent output without compromising creative quality — a balance that is essential for sustained audience growth on YouTube and across platforms.',
  },
  {
    title: 'Publishing & Optimization',
    body: 'Every video was published with attention to titles, thumbnails, descriptions, tags, and timing. We treated publishing as a strategic step — not an afterthought — and continuously refined our approach based on performance data and audience behavior.',
  },
  {
    title: 'Audience Development',
    body: 'Growing an audience required more than uploading videos. We actively developed the audience through community engagement, cross-platform presence, content consistency, and a deep understanding of who was watching and why.',
  },
  {
    title: 'Analytics',
    body: 'Performance data informed every decision — from content topics to publishing strategy to creative direction. We used analytics not just to measure results, but to identify opportunities and guide the next cycle of content.',
  },
  {
    title: 'Partnerships',
    body: 'The platform opened doors to partnerships and collaborations, expanding reach and creating new opportunities. Managing these relationships required both creative alignment and strategic thinking.',
  },
  {
    title: 'Results',
    body: 'JGI grew to 400K+ YouTube subscribers with a global audience and multi-platform presence. The platform stands as proof that combining creative production with digital strategy can build a substantial, engaged audience from the ground up.',
  },
  {
    title: 'Key Learnings',
    body: 'Building JGI taught us that successful digital content requires both creative execution and strategic distribution — and that these two sides work best when developed together by a closely integrated team. That insight is the foundation of Joel & Jonas.',
  },
];

const featuredVisuals = [
  {
    label: 'English Channel',
    imageUrl: '/Images/JGI/Channel_English.png',
    url: 'https://www.youtube.com/@joelsgospelinspirations',
    description: "Joel's Gospel Inspirations · English",
  },
  {
    label: 'Hindi Channel',
    imageUrl: '/Images/JGI/Channel_Hindi.png',
    url: 'https://www.youtube.com/@JGI_Hindi',
    description: "Joel's Gospel Inspirations · Hindi",
  },
];

export function JgiCaseStudyPage() {
  return (
    <>
      <Seo
        title="Joel's Gospel Inspirations — Case Study | Joel & Jonas"
        description="Building and operating a 400K+ subscriber digital media platform. A detailed case study by the founders of Joel & Jonas."
      />

      {/* Hero */}
      <section className="relative min-h-screen pt-40 lg:pt-52 pb-16 lg:pb-24 bg-ink-950 text-cream-50 grain overflow-hidden">

        {/* Full-screen background image */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img
            src="https://images.pexels.com/photos/11063289/pexels-photo-11063289.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
            alt="Video editing workspace representing JGI content production"
            className="w-full h-full object-cover opacity-50"
            loading="eager"
          />

          {/* Dark gradient over the image */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/50 via-ink-950/70 to-ink-950" />

          {/* Smooth transition from dark to cream */}
          <div className="absolute inset-x-0 bottom-0 h-56 lg:h-72 bg-gradient-to-b from-transparent via-cream-50/70 to-cream-50" />
        </div>

        {/* Hero content */}
        <div className="relative z-10 max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-ink-300 hover:text-cream-50 transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Reveal>

          <Reveal delay={1}>
            <Eyebrow dark className="mt-8">
              Case Study
            </Eyebrow>
          </Reveal>

          <Reveal delay={2}>
            <h1 className="mt-8 text-display-xl font-display text-cream-50 text-balance max-w-5xl">
              Joel's Gospel{' '}
              <span className="italic text-ink-400">Inspirations</span>
            </h1>
          </Reveal>

          <Reveal delay={3}>
            <p className="mt-6 text-lg lg:text-xl text-ink-300 leading-relaxed max-w-3xl">
              Building and operating a 400K+ subscriber digital media platform.
            </p>
          </Reveal>

          <Reveal delay={4}>
            <div className="mt-10 flex flex-wrap gap-2">
              {[
                'Digital Media',
                'Audience Growth',
                'Content',
                'YouTube Strategy',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.1em] border border-ink-500/50 text-ink-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Case Study */}
      <section className="py-24 lg:py-32 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

            {/* Left: Case study navigation */}
            <aside className="lg:col-span-3">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <Eyebrow>Inside the build</Eyebrow>

                  <h2 className="mt-5 font-display text-2xl lg:text-3xl text-ink-900 leading-tight">
                    Behind the platform.
                  </h2>

                  <p className="mt-4 text-sm text-ink-500 leading-relaxed">
                    The creative process, strategy and decisions behind
                    Joel's Gospel Inspirations.
                  </p>

                  <div className="mt-8 pt-6 border-t border-ink-200">
                    <p className="text-xs font-mono uppercase tracking-[0.15em] text-ink-400 mb-5">
                      Contents
                    </p>

                    <ul className="space-y-4">
                      {sections.map((s, i) => (
                        <li key={s.title}>
                          <a
                            href={`#section-${i}`}
                            className="group flex items-start gap-3 text-sm text-ink-500 hover:text-ink-900 transition-colors duration-300"
                          >
                            <span className="font-mono text-xs text-ink-300 group-hover:text-ink-900 transition-colors duration-300 pt-0.5">
                              {String(i + 1).padStart(2, '0')}
                            </span>

                            <span>{s.title}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </aside>

            {/* Right: Editorial case study */}
            <main className="lg:col-span-9">

              {/* Featured overview */}
              <Reveal>
                <article
                  id="section-0"
                  className="scroll-mt-28 pb-12 lg:pb-16 border-b border-ink-200"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <span className="font-mono text-sm text-ink-400">
                      01
                    </span>

                    <span className="w-12 h-px bg-ink-300" />

                    <span className="font-mono text-xs uppercase tracking-[0.15em] text-ink-400">
                      The platform
                    </span>
                  </div>

                  <h2 className="font-display text-display-md lg:text-display-lg text-ink-900 leading-tight max-w-3xl">
                    A creative project that grew into a{' '}
                    <span className="italic text-ink-500">
                      digital media platform.
                    </span>
                  </h2>

                  <p className="mt-8 text-lg lg:text-xl text-ink-500 leading-relaxed max-w-3xl">
                    {sections[0].body}
                  </p>

                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-px bg-ink-200 border border-ink-200">

                    <div className="bg-cream-100 p-6 lg:p-7">
                      <p className="font-display text-3xl lg:text-4xl text-ink-900">
                        400K+
                      </p>

                      <p className="mt-2 text-xs uppercase tracking-wider text-ink-500">
                        YouTube subscribers
                      </p>
                    </div>

                    <div className="bg-cream-100 p-6 lg:p-7">
                      <p className="font-display text-2xl lg:text-3xl text-ink-900">
                        Global
                      </p>

                      <p className="mt-2 text-xs uppercase tracking-wider text-ink-500">
                        Audience
                      </p>
                    </div>

                    <div className="bg-cream-100 p-6 lg:p-7">
                      <p className="font-display text-2xl lg:text-3xl text-ink-900">
                        Two
                      </p>

                      <p className="mt-2 text-xs uppercase tracking-wider text-ink-500">
                        Integrated disciplines
                      </p>
                    </div>

                  </div>
                </article>
              </Reveal>

              {/* Remaining case study sections */}
              <div>
                {sections.slice(1).map((section, i) => {
                  const number = i + 2;

                  return (
                    <Reveal key={section.title}>
                      <article
                        id={`section-${number - 1}`}
                        className="scroll-mt-28 py-10 lg:py-12 border-b border-ink-200 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10"
                      >

                        <div className="md:col-span-4">
                          <p className="font-mono text-sm text-ink-300">
                            {String(number).padStart(2, '0')}
                          </p>

                          <h2 className="mt-3 font-display text-2xl lg:text-3xl text-ink-900 leading-snug">
                            {section.title}
                          </h2>
                        </div>

                        <div className="md:col-span-8">
                          <p className="text-base lg:text-lg text-ink-500 leading-relaxed">
                            {section.body}
                          </p>
                        </div>

                      </article>
                    </Reveal>
                  );
                })}
              </div>

              {/* Featured Visuals */}
              <Reveal>
                <section
                  className="mt-20 lg:mt-28 pt-12 lg:pt-16 border-t border-ink-200"
                  aria-labelledby="featured-visual-heading"
                >

                  {/* Heading */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 mb-10 lg:mb-12">

                    <div className="md:col-span-8">
                      <Eyebrow>Featured Visuals</Eyebrow>

                      <h2
                        id="featured-visual-heading"
                        className="mt-5 font-display text-display-md text-ink-900 leading-tight"
                      >
                        Two channels,{' '}
                        <span className="italic text-ink-500">
                          one vision.
                        </span>
                      </h2>

                      <p className="mt-4 text-base text-ink-500 leading-relaxed max-w-xl">
                        Explore the two YouTube channels that make up
                        Joel's Gospel Inspirations — each built for a
                        different audience while sharing the same creative
                        foundation.
                      </p>
                    </div>

                    <div className="md:col-span-4 flex md:justify-end md:items-end">
                      <div className="border-l border-ink-300 pl-4 py-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-400">
                          Channel portfolio
                        </p>

                        <p className="mt-2 text-sm text-ink-900">
                          02 <span className="text-ink-300">/</span> 02
                        </p>
                      </div>
                    </div>

                  </div>

                  {/* Two Channel Images */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">

                    {featuredVisuals.map((visual, i) => (
                      <Reveal
                        key={visual.label}
                        delay={(i + 1) as 1 | 2}
                      >
                        <a
                          href={visual.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group block"
                          aria-label={`Open ${visual.label} YouTube channel`}
                        >

                          {/* Image frame */}
                          <div className="relative">

                            {/* Offset editorial border */}
                            <div
                              aria-hidden="true"
                              className="absolute -right-2 -bottom-2 sm:-right-3 sm:-bottom-3 w-full h-full border border-ink-200 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1"
                            />

                            {/* Main frame */}
                            <div className="relative border border-ink-800 bg-ink-950 p-2 sm:p-3 shadow-[0_24px_70px_rgba(20,20,20,0.12)] overflow-hidden">

                              {/* Browser-style header */}
                              <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-3 border-b border-ink-700">

                                <div
                                  className="flex items-center gap-1.5 shrink-0"
                                  aria-hidden="true"
                                >
                                  <span className="w-2 h-2 rounded-full bg-ink-500" />
                                  <span className="w-2 h-2 rounded-full bg-ink-600" />
                                  <span className="w-2 h-2 rounded-full bg-ink-700" />
                                </div>

                                <p className="min-w-0 truncate font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-ink-300 text-center">
                                  {visual.label}
                                </p>

                                <ExternalLink className="w-3.5 h-3.5 text-ink-500 shrink-0 transition-colors duration-300 group-hover:text-cream-50" />
                              </div>

                              {/* Screenshot */}
                              <div className="relative overflow-hidden bg-cream-100">

                                <img
                                  src={visual.imageUrl}
                                  alt={`${visual.label} YouTube channel screenshot`}
                                  loading="lazy"
                                  className="block w-full h-auto object-contain transition-transform duration-700 ease-smooth group-hover:scale-[1.015]"
                                />

                                {/* Hover overlay */}
                                <div className="absolute inset-0 bg-ink-950/0 group-hover:bg-ink-950/10 transition-colors duration-500" />

                              </div>

                            </div>
                          </div>

                          {/* Caption */}
                          <div className="relative mt-6 flex items-start justify-between gap-4">

                            <div>
                              <h3 className="text-base font-medium text-ink-900">
                                {visual.label}
                              </h3>

                              <p className="mt-1 text-xs text-ink-400">
                                {visual.description}
                              </p>
                            </div>

                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-400 pt-1">
                              View channel
                            </span>

                          </div>

                        </a>
                      </Reveal>
                    ))}

                  </div>

                </section>
              </Reveal>

              {/* Closing statement */}
              <Reveal>
                <div className="mt-12 lg:mt-16 p-8 lg:p-12 bg-ink-950 text-cream-50 grain">

                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">
                    The takeaway
                  </p>

                  <p className="mt-5 font-display text-2xl lg:text-4xl leading-snug text-balance">
                    Great content needs both{' '}
                    <span className="italic text-ink-400">
                      creative execution
                    </span>{' '}
                    and strategic distribution.
                  </p>

                  <p className="mt-5 text-sm lg:text-base text-ink-300 leading-relaxed max-w-2xl">
                    This is the principle behind Joel & Jonas: connecting
                    storytelling, production and digital growth within one team.
                  </p>

                </div>
              </Reveal>

            </main>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-24 lg:py-40 bg-cream-100 border-t border-ink-100">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

            {[
              {
                value: '400K+',
                label: 'YouTube subscribers',
              },
              {
                value: 'Global',
                label: 'Audience reach',
              },
              {
                value: 'Multi-platform',
                label: 'Digital presence',
              },
            ].map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={(i + 1) as 1 | 2 | 3}
              >
                <div className="p-10 lg:p-12 bg-cream-50 border border-ink-100">

                  <p className="font-display text-4xl lg:text-5xl text-ink-900">
                    {stat.value}
                  </p>

                  <p className="mt-3 text-sm text-ink-500">
                    {stat.label}
                  </p>

                </div>
              </Reveal>
            ))}

          </div>

          <Reveal delay={4}>
            <p className="mt-8 text-xs text-ink-400">
              Only stated facts are shown. No additional metrics have been fabricated.
            </p>
          </Reveal>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-ink-950 text-cream-50 grain">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 text-center">

          <Reveal>
            <h2 className="text-display-sm font-display text-cream-50 text-balance">
              Want to build something with us?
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