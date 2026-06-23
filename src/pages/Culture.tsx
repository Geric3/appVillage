import { Link } from 'react-router'
import { ArrowRight, Music, Palette, Utensils, Users } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const traditions = [
  {
    icon: Music,
    title: 'Danse Nguim nou',
    description:
      'La danse du soleil, animée par les balafons et le kuffo, est au cœur des célébrations Bamendou. Cette danse énergique, pratiquée lors des cérémonies importantes, symbolise la joie et l\'unité de la communauté.',
    image: '/images/culture-dance.jpg',
  },
  {
    icon: Palette,
    title: 'Masques royaux Tukah',
    description:
      'Le masque royal Tukah, datant du XVIIIe siècle, est l\'un des trésors les plus précieux de Bamendou. Richement décoré de perles, de plumes et de motifs symboliques, il incarne l\'autorité et la spiritualité du chef.',
    image: '/images/gallery-mask.jpg',
  },
  {
    icon: Users,
    title: 'Sociétés secrètes Aka\'A',
    description:
      'Les Aka\'A sont des sociétés secrètes qui se réunissent tous les 8 jours de la semaine bamiléké. Composées des « sept », des « neuf » et des dignitaires, elles jouent un rôle essentiel dans la gouvernance traditionnelle.',
    image: '/images/culture-masks.jpg',
  },
  {
    icon: Utensils,
    title: 'Gastronomie Bamiléké',
    description:
      'La cuisine Bamendou reflète la richesse du terroir : le kondre (ragoût de bœuf aux plantains), le ndolé (épinards amers aux crevettes), le fufu et le vin de palme raphia sont des incontournables des festivités.',
    image: '/images/gallery-cuisine.jpg',
  },
]

const arts = [
  {
    title: 'Tissage du Ndop',
    description:
      'Le Ndop est un tissu traditionnel aux motifs indigo et blanc, tissé sur des métiers à tisser en bois. Chaque motif raconte une histoire — fertilité, directions cardinales, équilibre entre les vivants et les morts.',
    image: '/images/gallery-weaving.jpg',
  },
  {
    title: 'Sculpture sur bois',
    description:
      'Les artisans Bamendou sculptent des figures anthropomorphes, des colonnes décoratives et des reliefs qui ornent les chefferies. L\'araignée et sa toile, symboles des liens avec les ancêtres, sont des motifs récurrents.',
    image: '/images/gallery-artisans.jpg',
  },
]

export default function Culture() {
  const ref1 = useScrollAnimation()
  const ref2 = useScrollAnimation()
  const ref3 = useScrollAnimation()

  return (
    <>
      {/* Page Header */}
      <section className="relative min-h-[50vh] max-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-culture.jpg"
            alt="Culture Bamendou"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-bamendou-dark/50" />
        </div>
        <div className="relative z-10 text-center px-4">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
            Découvrir
          </p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] text-bamendou-cream">
            Culture
          </h1>
        </div>
      </section>

      {/* Introduction */}
      <section ref={ref1} className="py-20 md:py-32 bg-bamendou-cream">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <p className="animate-item font-accent text-2xl md:text-3xl text-bamendou-terracotta mb-4">
              Un héritage millénaire
            </p>
            <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-6">
              Les traditions qui façonnent notre identité
            </h2>
            <p className="animate-item font-body text-bamendou-brown leading-relaxed">
              La culture Bamendou est profondément ancrée dans les traditions du peuple
              Bamiléké. De la danse Nguim nou aux masques royaux Tukah, en passant par
              le tissage du Ndop et les cérémonies des sociétés secrètes, chaque aspect
              de notre culture raconte l&apos;histoire d&apos;un peuple fier et résilient.
            </p>
          </div>
        </div>
      </section>

      {/* Traditions */}
      <section ref={ref2} className="py-20 md:py-32 bg-bamendou-sand/30">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <p className="animate-item font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4 text-center">
            Traditions vivantes
          </p>
          <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-16 text-center">
            Célébrer l&apos;esprit Bamendou
          </h2>

          <div className="space-y-20">
            {traditions.map((tradition, i) => (
              <div
                key={tradition.title}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  i % 2 === 1 ? 'lg:[direction:rtl]' : ''
                }`}
              >
                <div className={i % 2 === 1 ? 'lg:[direction:ltr]' : ''}>
                  <div className="animate-item w-12 h-12 bg-bamendou-terracotta/10 rounded-full flex items-center justify-center mb-6">
                    <tradition.icon size={22} className="text-bamendou-terracotta" />
                  </div>
                  <h3 className="animate-item font-display text-2xl md:text-3xl text-bamendou-dark mb-4">
                    {tradition.title}
                  </h3>
                  <p className="animate-item font-body text-bamendou-brown leading-relaxed">
                    {tradition.description}
                  </p>
                </div>
                <div className={`animate-item ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                  <img
                    src={tradition.image}
                    alt={tradition.title}
                    className="w-full rounded-2xl shadow-lg"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Arts & Crafts */}
      <section ref={ref3} className="py-20 md:py-32 bg-bamendou-cream">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <p className="animate-item font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4 text-center">
            Arts & Artisanat
          </p>
          <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-16 text-center">
            Le savoir-faire de nos artisans
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {arts.map((art) => (
              <div
                key={art.title}
                className="animate-item group bg-bamendou-surface rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="font-display text-xl text-bamendou-dark mb-3">{art.title}</h3>
                  <p className="font-body text-sm text-bamendou-brown leading-relaxed">{art.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-bamendou-dark">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12 text-center">
          <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-cream mb-6">
            Plongez plus profondément dans notre histoire
          </h2>
          <p className="animate-item font-body text-bamendou-cream/70 mb-8 max-w-xl mx-auto">
            Découvrez les origines de Bamendou et la lignée de ses chefs depuis le roi Kepantan.
          </p>
          <Link
            to="/history"
            className="animate-item inline-flex items-center gap-2 px-8 py-3.5 bg-bamendou-terracotta text-bamendou-cream rounded-full font-body text-sm font-semibold hover:bg-[#A84D1F] hover:scale-[1.02] transition-all duration-300"
          >
            Découvrir l&apos;histoire
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
