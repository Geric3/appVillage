import { Link } from 'react-router'
import { ArrowRight, MapPin, Users, Calendar } from 'lucide-react'
import ConcentricCircles from '@/sections/ConcentricCircles'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

/* ────────────── Hero Section ────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-bamendou-cream">
      <ConcentricCircles />

      {/* Background image with overlay */}
      <div className="absolute inset-0 z-[1]">
        <img
          src="/images/hero-home.jpg"
          alt="Paysage de Bamendou"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bamendou-cream/60 via-transparent to-bamendou-cream/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="animate-item font-body text-xs md:text-sm font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-6">
          Région de l&apos;Ouest · Cameroun · Pays Bamiléké
        </p>
        <h1 className="animate-item font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-[-0.02em] text-bamendou-dark mb-6">
          Bienvenue à<br />Bamendou
        </h1>
        <p className="animate-item font-body text-base md:text-lg text-bamendou-brown max-w-xl mx-auto mb-10 leading-relaxed">
          Découvrez l&apos;histoire, la culture et les traditions d&apos;un village
          Bamiléké au cœur des Grassfields du Cameroun.
        </p>
        <div className="animate-item flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/history"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-bamendou-terracotta text-bamendou-cream rounded-full font-body text-sm font-semibold hover:bg-[#A84D1F] hover:scale-[1.02] transition-all duration-300"
          >
            Découvrir notre histoire
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/gallery"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 border-[1.5px] border-bamendou-dark text-bamendou-dark rounded-full font-body text-sm font-semibold hover:bg-bamendou-dark hover:text-bamendou-cream transition-all duration-300"
          >
            Explorer la galerie
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="font-body text-xs uppercase tracking-[0.15em] text-bamendou-muted">Scroll</span>
        <div className="w-[1px] h-8 bg-bamendou-muted/40 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-bamendou-terracotta animate-bounce" />
        </div>
      </div>
    </section>
  )
}

/* ────────────── Intro Section ────────────── */
function IntroSection() {
  const ref = useScrollAnimation()

  return (
    <section ref={ref} className="py-20 md:py-32 bg-bamendou-cream">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="animate-item font-accent text-2xl md:text-3xl text-bamendou-terracotta mb-4">
              Un village riche en histoire
            </p>
            <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-6">
              Au cœur du pays Bamiléké depuis le XVI<sup>e</sup> siècle
            </h2>
            <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-6">
              Bamendou est un groupement situé dans l&apos;arrondissement de Penka-Michel,
              département de la Menoua, région de l&apos;Ouest du Cameroun. Siège d&apos;une
              chefferie traditionnelle de 2<sup>e</sup> degré, notre communauté perpétue
              les valeurs et les traditions ancestrales du peuple Bamiléké.
            </p>
            <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-8">
              Des hauts plateaux d&apos;altitude variant de 1 400 m à 1 700 m, notre terre
              nourricière abrite des savanes herbeuses, des galeries de raphia le long des
              rivières et des bois sacrés qui entourent nos chefferies.
            </p>
            <Link
              to="/history"
              className="animate-item inline-flex items-center gap-2 font-body text-sm font-semibold text-bamendou-terracotta hover:gap-3 transition-all duration-300"
            >
              Lire notre histoire complète
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="animate-item relative">
            <img
              src="/images/story-origins.jpg"
              alt="Origines de Bamendou"
              className="w-full rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-6 -left-6 bg-bamendou-terracotta text-bamendou-cream p-6 rounded-xl max-w-[200px]">
              <p className="font-display text-3xl">~500</p>
              <p className="font-body text-xs mt-1">années d&apos;histoire</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ────────────── Features Section ────────────── */
function FeaturesSection() {
  const ref = useScrollAnimation()

  const features = [
    {
      icon: MapPin,
      title: 'Terroir',
      description: 'Situé entre 1 400m et 1 700m d\'altitude, Bamendou bénéficie d\'un climat tropical d\'altitude avec des températures oscillant entre 18°C et 25°C.',
    },
    {
      icon: Users,
      title: 'Communauté',
      description: 'Une population unie autour de sa chefferie traditionnelle, ses sociétés secrètes Aka\'A et ses valeurs de solidarité ancestrales.',
    },
    {
      icon: Calendar,
      title: 'Traditions vivantes',
      description: 'Danse Nguim nou, masques sacrés, tissage Ndop et cérémonies traditionnelles perpétuées de génération en génération.',
    },
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-bamendou-sand/30">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="text-center mb-16">
          <p className="animate-item font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
            Ce qui nous définit
          </p>
          <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark">
            L&apos;essence de Bamendou
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="animate-item bg-bamendou-cream p-8 rounded-xl hover:shadow-lg transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-bamendou-terracotta/10 rounded-full flex items-center justify-center mb-6">
                <feature.icon size={22} className="text-bamendou-terracotta" />
              </div>
              <h3 className="font-display text-xl text-bamendou-dark mb-3">{feature.title}</h3>
              <p className="font-body text-sm text-bamendou-brown leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────── Culture Preview ────────────── */
function CulturePreview() {
  const ref = useScrollAnimation()

  return (
    <section ref={ref} className="py-20 md:py-32 bg-bamendou-cream">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="animate-item order-2 lg:order-1">
            <img
              src="/images/culture-dance.jpg"
              alt="Danse traditionnelle Bamiléké"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="animate-item font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
              Culture & Traditions
            </p>
            <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-6">
              Un patrimoine culturel vivant
            </h2>
            <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-4">
              Les Bamendou perpétuent les traditions ancestrales du peuple Bamiléké :
              la danse Nguim nou animée par les balafons et le kuffo, les masques
              royaux Tukah, le tissage du Ndop aux motifs indigo et blanc, et les
              cérémonies des sociétés secrètes Aka&apos;A.
            </p>
            <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-8">
              Chaque geste, chaque rythme, chaque motif tissé raconte l&apos;histoire
              de notre peuple — une histoire de résilience, de fierté et d&apos;unité.
            </p>
            <Link
              to="/culture"
              className="animate-item inline-flex items-center gap-2 px-6 py-3 bg-bamendou-terracotta text-bamendou-cream rounded-full font-body text-sm font-semibold hover:bg-[#A84D1F] hover:scale-[1.02] transition-all duration-300"
            >
              Explorer notre culture
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ────────────── Gallery Preview ────────────── */
function GalleryPreview() {
  const ref = useScrollAnimation()

  const images = [
    { src: '/images/gallery-gathering.jpg', alt: 'Rassemblement communautaire' },
    { src: '/images/gallery-weaving.jpg', alt: 'Tissage traditionnel' },
    { src: '/images/gallery-children.jpg', alt: 'Enfants en tenue traditionnelle' },
    { src: '/images/gallery-mask.jpg', alt: 'Masque royal Tukah' },
  ]

  return (
    <section ref={ref} className="py-20 md:py-32 bg-bamendou-dark">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <p className="animate-item font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
              Galerie
            </p>
            <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-cream">
              L&apos;âme de Bamendou en images
            </h2>
          </div>
          <Link
            to="/gallery"
            className="animate-item inline-flex items-center gap-2 mt-4 md:mt-0 font-body text-sm font-semibold text-bamendou-terracotta hover:gap-3 transition-all duration-300"
          >
            Voir toute la galerie
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              className="animate-item group relative overflow-hidden rounded-xl aspect-[4/3]"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bamendou-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────── CTA Section ────────────── */
function CTASection() {
  const ref = useScrollAnimation()

  return (
    <section ref={ref} className="py-20 md:py-32 bg-bamendou-terracotta relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="/images/hero-contact.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12 relative z-10 text-center">
        <h2 className="animate-item font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] text-bamendou-cream mb-6">
          Rejoignez la communauté
        </h2>
        <p className="animate-item font-body text-bamendou-cream/80 max-w-xl mx-auto mb-10 leading-relaxed">
          Que vous soyez un ressortissant, un ami de Bamendou ou simplement curieux
          de découvrir notre culture, nous serions ravis d&apos;échanger avec vous.
        </p>
        <Link
          to="/contact"
          className="animate-item inline-flex items-center gap-2 px-8 py-3.5 bg-bamendou-cream text-bamendou-terracotta rounded-full font-body text-sm font-semibold hover:bg-white hover:scale-[1.02] transition-all duration-300"
        >
          Nous contacter
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  )
}

/* ────────────── Home Page ────────────── */
export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <FeaturesSection />
      <CulturePreview />
      <GalleryPreview />
      <CTASection />
    </>
  )
}
