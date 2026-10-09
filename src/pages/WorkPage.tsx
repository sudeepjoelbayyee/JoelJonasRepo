import { Link } from 'react-router-dom';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Reveal } from '@/components/ui/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ButtonLink } from '@/components/ui/Button';


interface CaseStudyCardProps {
  name: string;
  metric?: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  slug?: string;
  isPlaceholder?: boolean;
}

function CaseStudyCard({ name, metric, category, imageUrl, imageAlt, slug, isPlaceholder }: CaseStudyCardProps) {
  const content = (
    <div className="group">
      <div className="relative aspect-[16/10] bg-ink-100 overflow-hidden">
        <img
          src={imageUrl}
          alt={imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute bottom-4 right-4 w-10 h-10 flex items-center justify-center bg-cream-50 text-ink-900 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
          {isPlaceholder ? <Plus className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
        </div>
      </div>
      <div className="mt-6">
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink-400">{category}</p>
        <h3 className="mt-3 font-display text-2xl lg:text-3xl text-ink-900 group-hover:text-ink-700 transition-colors duration-300">
          {name}
        </h3>
        {metric && (
          <p className="mt-2 text-base text-ink-500">{metric}</p>
        )}
      </div>
    </div>
  );

  if (slug) {
    return <Link to={slug}>{content}</Link>;
  }
  return content;
}

export function WorkPage() {
  return (
    <>
      <Seo
        title="Work | Joel & Jonas"
        description="A selection of projects and platforms built, managed and supported by Joel & Jonas — including a 380K+ subscriber digital media platform."
      />
      <section className="pt-40 lg:pt-52 pb-24 lg:pb-32 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <Eyebrow>Work</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-8 text-display-xl font-display text-ink-900 text-balance">
              Selected <span className="italic text-ink-500">work.</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-8 text-lg lg:text-xl text-ink-500 leading-relaxed max-w-2xl">
              A selection of projects and platforms we have built, managed and supported.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <Reveal>
              <CaseStudyCard
                name="Joel's Gospel Inspirations"
                metric="380K+ YouTube subscribers"
                category="Digital Media / Audience Growth / Content"
                imageUrl="https://images.pexels.com/photos/11063289/pexels-photo-11063289.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200"
                imageAlt="Video editing workspace representing the JGI digital media platform"
                slug="/work/jgi"
              />
            </Reveal>
            <Reveal delay={1}>
              <CaseStudyCard
                name="Wear His Truth"
                category="Branded Content / Campaign / Digital Media"
                imageUrl="https://images.pexels.com/photos/34037222/pexels-photo-34037222.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200"
                imageAlt="Filmmaker using a camera setup representing branded content production"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream-100 border-t border-ink-100">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="flex items-center gap-4 mb-12">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">
                Case Study Structure
              </span>
              <span className="flex-1 h-px bg-ink-200" />
            </div>
          </Reveal>

          <Reveal delay={1}>
            <p className="text-lg text-ink-500 max-w-2xl mb-16">
              Each project we share follows a consistent structure — covering the challenge,
              approach, execution, and what we learned along the way.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink-100">
            {['Challenge', 'Approach', 'Our Role', 'Execution', 'Results', 'What We Learned'].map((label, i) => (
              <Reveal key={label} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="bg-cream-50 p-8 lg:p-10 h-full">
                  <span className="font-mono text-sm text-ink-300">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 font-display text-xl text-ink-900">{label}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-cream-50">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <Reveal>
            <div className="border border-dashed border-ink-200 p-12 lg:p-16 text-center">
              <div className="w-14 h-14 mx-auto flex items-center justify-center border border-ink-200">
                <Plus className="w-6 h-6 text-ink-400" />
              </div>
              <h3 className="mt-6 font-display text-2xl text-ink-900">
                More case studies coming soon
              </h3>
              <p className="mt-4 text-ink-500 max-w-md mx-auto">
                Additional client work will be added as verified results and case studies become
                available.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-ink-950 text-cream-50 grain">
        <div className="max-w-8xl mx-auto px-6 lg:px-12 text-center">
          <Reveal>
            <h2 className="text-display-sm font-display text-cream-50 text-balance">
              Have a project in mind?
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
