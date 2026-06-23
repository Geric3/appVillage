import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const timelineEvents = [
  {
    date: 'XVIe siècle',
    title: 'Premières installations',
    description:
      'Les peuplades formant aujourd\'hui Bamendou s\'installent sur le site actuel. Elles sont organisées en villages autonomes dont les principaux sont Messing, Mentsa et surtout Lékéo, dirigé par le chef Folah Dendeng.',
  },
  {
    date: 'XVIIIe-XIXe siècle',
    title: 'Unification par le roi Kepantan',
    description:
      'Kepantan, accompagné de son frère Biet-Adoh, soumet tous les autres villages pour unifier le groupement. Aidé du précieux « Kuffo » remis par la veuve du chef de Nwou, il impose Mendou qui deviendra Bamendou sous la colonisation.',
  },
  {
    date: 'XIXe siècle',
    title: 'Expansion du royaume',
    description:
      'Les successeurs de Kepantan élargissent les possessions de Bamendou en s\'imposant devant Fotoula, Folefock, Fomewou, Fossonkeng et Fomessi. Ces villages constituent auj;ourd\'hui les sous-chefferies du groupement.',
  },
  {
    date: 'Début XXe siècle',
    title: 'Résistance et colonisation',
    description:
      'Fo Feudjio est tué par les Allemands à cause de sa résistance. Fo Ymele II (Teufeuyim) règne de 1915 à 1955, une période de 40 ans marquée par les défis de la colonisation allemande puis française.',
  },
  {
    date: '1955-1975',
    title: 'Ère moderniste',
    description:
      'Fo Dongmo Victor dirige Bamendou pendant 20 ans. C\'est une période de transition vers la modernité, alors que le Cameroun accède à l\'indépendance en 1960 et que les structures traditionnelles coexistent avec l\'administration moderne.',
  },
  {
    date: '1975-Aujourd\'hui',
    title: 'Règne de Fo Tsidie Gabriel',
    description:
      'Fo Tsidie Gabriel accède au trône en 1975. Son long règne de plus de 50 ans a vu Bamendou préserver ses traditions tout en s\'ouvrant au monde moderne. La chefferie continue de jouer un rôle central dans la vie communautaire.',
  },
]

function Timeline() {
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = lineRef.current
    if (!el) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      el.style.transform = 'scaleY(1)'
      return
    }

    const trigger = ScrollTrigger.create({
      trigger: el.parentElement,
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: true,
      onUpdate: (self) => {
        gsap.set(el, { scaleY: self.progress })
      },
    })

    return () => trigger.kill()
  }, [])

  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-bamendou-terracotta/20 md:-translate-x-[1px]">
        <div
          ref={lineRef}
          className="w-full h-full bg-bamendou-terracotta origin-top"
          style={{ transform: 'scaleY(0)' }}
        />
      </div>

      {/* Events */}
      <div className="space-y-12 md:space-y-16">
        {timelineEvents.map((event, i) => (
          <TimelineEvent key={i} event={event} index={i} />
        ))}
      </div>
    </div>
  )
}

function TimelineEvent({
  event,
  index,
}: {
  event: (typeof timelineEvents)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    gsap.set(el, { opacity: 0, y: 30 })

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
          delay: index * 0.05,
        })
      },
    })

    return () => trigger.kill()
  }, [index])

  const isLeft = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`relative pl-12 md:pl-0 ${
        isLeft ? 'md:pr-[52%] md:text-right' : 'md:pl-[52%] md:text-left'
      }`}
    >
      {/* Dot */}
      <div className="absolute left-2 md:left-1/2 top-3 w-4 h-4 rounded-full bg-bamendou-terracotta border-4 border-bamendou-cream md:-translate-x-1/2 z-10" />

      <div className="bg-bamendou-surface rounded-xl p-6 md:p-8 border-l-[3px] border-bamendou-terracotta">
        <p className="font-body text-xs font-medium uppercase tracking-[0.15em] text-bamendou-terracotta mb-2">
          {event.date}
        </p>
        <h3 className="font-display text-xl md:text-2xl text-bamendou-dark mb-3">
          {event.title}
        </h3>
        <p className="font-body text-sm text-bamendou-brown leading-relaxed">
          {event.description}
        </p>
      </div>
    </div>
  )
}

export default function History() {
  const ref = useScrollAnimation()
  const introRef = useScrollAnimation()

  return (
    <>
      {/* Page Header */}
      <section className="relative min-h-[50vh] max-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-history.jpg"
            alt="Histoire de Bamendou"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-bamendou-dark/50" />
        </div>
        <div className="relative z-10 text-center px-4">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
            Découvrir
          </p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] text-bamendou-cream">
            Histoire
          </h1>
        </div>
      </section>

      {/* Origins */}
      <section ref={introRef} className="py-20 md:py-32 bg-bamendou-cream">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="animate-item font-accent text-2xl md:text-3xl text-bamendou-terracotta mb-4">
                Les origines
              </p>
              <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-6">
                De Mendou à Bamendou
              </h2>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-4">
                Le nom &quot;Bamendou&quot; est issu de la déformation coloniale de &quot;Mendou&quot;,
                qui signifie faiblesse ou maigreur en langue Bamiléké. Cette appellation
                viendrait du fait que les ressortissants du village, venus de Bagam,
                passaient tout leur temps à danser — ce qui était considéré comme
                l&apos;occupation des paresseux et des faibles.
              </p>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-4">
                L&apos;histoire de la fondation remonte au chasseur Foladedeng qui, lors
                des funérailles de son ami chef du village Nwou, fut accompagné de la
                veuve du défunt et de ses deux enfants : Kembiet l&apos;aîné et Kepantan le cadet.
              </p>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed">
                C&apos;est Kepantan qui, grâce au précieux &quot;Kuffo&quot; (instrument sacré de
                chefferie) remis par la veuve, unifia le groupement et devint le tout
                premier chef de Bamendou.
              </p>
            </div>
            <div className="animate-item relative">
              <img
                src="/images/story-origins.jpg"
                alt="Roi Kepantan fondateur de Bamendou"
                className="w-full rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-bamendou-dark text-bamendou-cream p-6 rounded-xl max-w-[220px]">
                <p className="font-display text-lg">Roi Kepantan</p>
                <p className="font-body text-xs mt-1 text-bamendou-sand/70">Premier chef de Bamendou</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Geography */}
      <section ref={ref} className="py-20 md:py-32 bg-bamendou-sand/30">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="animate-item order-2 lg:order-1">
              <img
                src="/images/story-land.jpg"
                alt="Terres agricoles de Bamendou"
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <p className="animate-item font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
                Géographie
              </p>
              <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-6">
                Une terre nourricière
              </h2>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-4">
                Bamendou est situé aux coordonnées 5°22&apos;30&quot; à 5°28&apos; de latitude Nord
                et 10°07&apos;30&quot; à 10°15&apos; de longitude Est. Le relief est constitué de
                hauts plateaux d&apos;altitude variant de 1 400 m au Nord à 1 700 m au Sud.
              </p>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-4">
                Le sommet le plus haut est le massif du Bani (1 921 m) situé à Sonkeng.
                La végétation comporte des savanes herbeuses, des galeries de raphia le
                long des rivières et quelques bois sacrés autour des chefferies.
              </p>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed">
                Le climat est tropical d&apos;altitude avec deux saisons : une saison sèche
                de mi-novembre à mi-mars et une saison des pluies de mi-mars à mi-novembre.
                Les températures varient entre 18°C et 25°C.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-32 bg-bamendou-cream">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="text-center mb-16">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
              Chronologie
            </p>
            <h2 className="font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark">
              La dynastie des rois Bamendou
            </h2>
          </div>

          <Timeline />
        </div>
      </section>

      {/* Dynastie table */}
      <section className="py-20 md:py-32 bg-bamendou-dark">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-cream mb-4">
              Les chefs de Bamendou
            </h2>
            <p className="animate-item font-body text-bamendou-cream/60 max-w-2xl mx-auto">
              Depuis le roi Kepantan jusqu&apos;à Fo Tsidie Gabriel, la lignée des chefs
              Bamendou perpétue les traditions et l&apos;unité du groupement.
            </p>
          </div>

          <div className="animate-item overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-bamendou-cream/10">
                  <th className="py-4 pr-4 font-body text-xs font-medium uppercase tracking-[0.1em] text-bamendou-terracotta">
                    Ordre
                  </th>
                  <th className="py-4 pr-4 font-body text-xs font-medium uppercase tracking-[0.1em] text-bamendou-terracotta">
                    Nom
                  </th>
                  <th className="py-4 pr-4 font-body text-xs font-medium uppercase tracking-[0.1em] text-bamendou-terracotta">
                    Période
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { order: '1', name: 'Fo Kepantan', period: 'Fondateur' },
                  { order: '2', name: 'Fo Pepan (Dongmo I)', period: '' },
                  { order: '3', name: 'Fo Tekacta', period: '' },
                  { order: '4', name: 'Fo Ngoutsa', period: '' },
                  { order: '5', name: 'Fo Tejiokik', period: '' },
                  { order: '6', name: 'Fo Ymele I (Adjimele)', period: '' },
                  { order: '7', name: 'Fo Feujio', period: '' },
                  { order: '8', name: 'Fo Ymele II (Teufeuyim)', period: '1915 — 1955 (40 ans)' },
                  { order: '9', name: 'Fo Dongmo Victor', period: '1955 — 1975 (20 ans)' },
                  { order: '10', name: 'Fo Tsidie Gabriel', period: '1975 — Aujourd\'hui' },
                ].map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-bamendou-cream/5 hover:bg-bamendou-cream/5 transition-colors"
                  >
                    <td className="py-4 pr-4 font-body text-sm text-bamendou-cream/60">
                      {row.order}
                    </td>
                    <td className="py-4 pr-4 font-display text-base text-bamendou-cream">
                      {row.name}
                    </td>
                    <td className="py-4 pr-4 font-body text-sm text-bamendou-cream/50">
                      {row.period}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-bamendou-terracotta">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12 text-center">
          <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-cream mb-6">
            Découvrez la Chefferie actuelle
          </h2>
          <Link
            to="/chiefdom"
            className="animate-item inline-flex items-center gap-2 px-8 py-3.5 bg-bamendou-cream text-bamendou-terracotta rounded-full font-body text-sm font-semibold hover:bg-white hover:scale-[1.02] transition-all duration-300"
          >
            Voir la Chefferie
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
