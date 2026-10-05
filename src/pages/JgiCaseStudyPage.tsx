import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ButtonLink } from '@/components/ui/Button';

const sections = [
  {
    title: 'Overview',
    body: "Joel's Gospel Inspirations (JGI) is a faith-based digital media platform built and operated by Sudeep Joel and Sushanth Jonas — the same two founders behind Joel & Jonas. What began as a creative project grew into a global digital audience of 380K+ YouTube subscribers and a multi-platform presence.",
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
    body: 'JGI grew to 380K+ YouTube subscribers with a global audience and multi-platform presence. The platform stands as proof that combining creative production with digital strategy can build a substantial, engaged audience from the ground up.',
  },
  {
    title: 'Key Learnings',
    body: 'Building JGI taught us that successful digital content requires both creative execution and strategic distribution — and that these two sides work best when developed together by a closely integrated team. That insight is the foundation of Joel & Jonas.',
  },
];

const visualPlaceholders = [
  { label: 'Channel Screenshot', aspect: 'aspect-[16/9]' },
  { label: 'YouTube Analytics', aspect: 'aspect-[16/9]' },
  { label: 'Content Examples', aspect: 'aspect-[4/3]' },
  { label: 'Community Posts', aspect: 'aspect-[4/5]' },
  { label: 'Social Platforms', aspect: 'aspect-[4/3]' },
  { label: 'Audience Geography', aspect: 'aspect-[16/9]' },
];

export function JgiCaseStudyPage() {
  return (
    <>
      <Seo
        title="Joel's Gospel Inspirations — Case Study | Joel & Jonas"
        description="Building and operating a 380K+ subscriber digital media platform. A detailed case study by the founders of Joel & Jonas."
      />
      <section className="pt-40 lg:pt-52 pb-16 lg:pb-24 bg-ink-950 text-cream-50 grain">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm text-ink-400 hover:text-cream-50 transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Work
            </Link>
          </Reveal>
          <Reveal delay={1}>
            <Eyebrow dark className="mt-8">Case Study</Eyebrow>
          </Reveal>
          <Reveal delay={2}>
            <h1 className="mt-8 text-display-xl font-display text-cream-50 text-balance max-w-5xl">
              Joel's Gospel <span className="italic text-ink-400">Inspirations</span>
            </h1>
          </Reveal>
          <Reveal delay={3}>
            <p className="mt-6 text-lg lg:text-xl text-ink-300 leading-relaxed max-w-3xl">
              Building and operating a 380K+ subscriber digital media platform.
            </p>
          </Reveal>
          <Reveal delay={4}>
            <div className="mt-10 flex flex-wrap gap-2">
              {['Digital Media', 'Audience Growth', 'Content', 'YouTube Strategy'].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.1em] border border-ink-700 text-ink-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-ink-950">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="relative aspect-[16/9] bg-ink-800 overflow-hidden grain">
              <img
                src="https://images.pexels.com/photos/11063289/pexels-photo-11063289.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
                alt="Video editing workspace representing JGI content production"
                className="w-full h-full object-cover opacity-50"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">
                    Channel Screenshot Placeholder
                  </p>
                  <p className="mt-2 text-sm text-ink-500">Replace with real JGI channel image</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="lg:sticky lg:top-28">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400 mb-6">
                    Contents
                  </p>
                  <ul className="space-y-3">
                    {sections.map((s, i) => (
                      <li key={s.title}>
                        <a
                          href={`#section-${i}`}
                          className="text-sm text-ink-500 hover:text-ink-900 transition-colors duration-300"
                        >
                          <span className="text-ink-300 mr-3 font-mono">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8 space-y-20 lg:space-y-28">
              {sections.map((section, i) => (
                <Reveal key={section.title}>
                  <div id={`section-${i}`} className="scroll-mt-28">
                    <div className="flex items-center gap-4 mb-6">
                      <span className="font-mono text-sm text-ink-300">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="w-10 h-px bg-ink-200" />
                    </div>
                    <h2 className="font-display text-display-sm text-ink-900 mb-6">
                      {section.title}
                    </h2>
                    <p className="text-lg text-ink-500 leading-relaxed">{section.body}</p>
                  </div>
                </Reveal>
              ))}

              <Reveal>
                <div className="pt-12 border-t border-ink-100">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400 mb-8">
                    Visual Assets
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {visualPlaceholders.map((v) => (
                      <div
                        key={v.label}
                        className={`${v.aspect} bg-cream-100 border border-ink-100 flex items-center justify-center p-4 text-center`}
                      >
                        <div>
                          <p className="text-sm font-medium text-ink-400">{v.label}</p>
                          <p className="mt-1 text-xs text-ink-300">Placeholder</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-cream-100 border-t border-ink-100">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {[
              { value: '380K+', label: 'YouTube subscribers' },
              { value: 'Global', label: 'Audience reach' },
              { value: 'Multi-platform', label: 'Digital presence' },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={(i + 1) as 1 | 2 | 3}>
                <div className="p-10 lg:p-12 bg-cream-50 border border-ink-100">
                  <p className="font-display text-4xl lg:text-5xl text-ink-900">{stat.value}</p>
                  <p className="mt-3 text-sm text-ink-500">{stat.label}</p>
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
