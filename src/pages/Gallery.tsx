import { useState, useRef, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

type Category = 'all' | 'landscapes' | 'culture' | 'chiefdom' | 'events'

interface GalleryItem {
  src: string
  alt: string
  category: Category
  title: string
}

const galleryItems: GalleryItem[] = [
  { src: '/images/hero-home.jpg', alt: 'Vue aérienne de Bamendou', category: 'landscapes', title: 'Vue aérienne de Bamendou' },
  { src: '/images/gallery-gathering.jpg', alt: 'Rassemblement communautaire', category: 'events', title: 'Rassemblement sous l\'arbre sacré' },
  { src: '/images/gallery-weaving.jpg', alt: 'Tissage du Ndop', category: 'culture', title: 'Tissage traditionnel du Ndop' },
  { src: '/images/gallery-mask.jpg', alt: 'Masque royal Tukah', category: 'culture', title: 'Masque royal Tukah' },
  { src: '/images/gallery-children.jpg', alt: 'Enfants en tenue traditionnelle', category: 'events', title: 'Jeunes en tenue cérémonielle' },
  { src: '/images/hero-chiefdom.jpg', alt: 'Chefferie de Bamendou', category: 'chiefdom', title: 'La Chefferie de Bamendou' },
  { src: '/images/culture-dance.jpg', alt: 'Danse Nguim nou', category: 'culture', title: 'Danse Nguim nou' },
  { src: '/images/gallery-cuisine.jpg', alt: 'Cuisine traditionnelle', category: 'culture', title: 'Cuisine Bamiléké traditionnelle' },
  { src: '/images/gallery-artisans.jpg', alt: 'Artisans sculpteurs', category: 'culture', title: 'Artisans sculpteurs sur bois' },
  { src: '/images/story-land.jpg', alt: 'Plantations de café', category: 'landscapes', title: 'Plantations de café et cacao' },
  { src: '/images/culture-masks.jpg', alt: 'Collection de masques', category: 'culture', title: 'Collection de masques cérémoniels' },
  { src: '/images/gallery-aerial.jpg', alt: 'Vue aérienne de la chefferie', category: 'chiefdom', title: 'Vue aérienne de la Chefferie' },
]

const categories: { key: Category; label: string }[] = [
  { key: 'all', label: 'Tout' },
  { key: 'landscapes', label: 'Paysages' },
  { key: 'culture', label: 'Culture' },
  { key: 'chiefdom', label: 'Chefferie' },
  { key: 'events', label: 'Événements' },
]

/* ────────────── Lightbox ────────────── */
function Lightbox({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: {
  items: GalleryItem[]
  currentIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose, onPrev, onNext])

  const item = items[currentIndex]
  if (!item) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-bamendou-dark/95 flex items-center justify-center"
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-10 p-2 text-bamendou-cream hover:text-bamendou-terracotta transition-colors"
        aria-label="Fermer"
      >
        <X size={28} />
      </button>

      <button
        onClick={onPrev}
        className="absolute left-4 z-10 p-2 text-bamendou-cream hover:text-bamendou-terracotta transition-colors"
        aria-label="Précédent"
      >
        <ChevronLeft size={36} />
      </button>

      <button
        onClick={onNext}
        className="absolute right-4 z-10 p-2 text-bamendou-cream hover:text-bamendou-terracotta transition-colors"
        aria-label="Suivant"
      >
        <ChevronRight size={36} />
      </button>

      <div className="max-w-5xl max-h-[85vh] px-16">
        <img
          src={item.src}
          alt={item.alt}
          className="max-w-full max-h-[75vh] object-contain rounded-lg"
        />
        <p className="text-center font-body text-sm text-bamendou-cream/70 mt-4">
          {item.title}
        </p>
        <p className="text-center font-body text-xs text-bamendou-cream/40 mt-1">
          {currentIndex + 1} / {items.length}
        </p>
      </div>
    </div>
  )
}

/* ────────────── Gallery Page ────────────── */
export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const ref = useScrollAnimation()

  const filteredItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const prevImage = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null
    )
  const nextImage = () =>
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % filteredItems.length : null
    )

  return (
    <>
      {/* Page Header */}
      <section className="relative min-h-[50vh] max-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-gallery.jpg"
            alt="Galerie"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-bamendou-dark/50" />
        </div>
        <div className="relative z-10 text-center px-4">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
            Découvrir
          </p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] text-bamendou-cream">
            Galerie
          </h1>
        </div>
      </section>

      {/* Gallery Content */}
      <section ref={ref} className="py-16 md:py-24 bg-bamendou-cream">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          {/* Category Filter */}
          <div className="animate-item flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-5 py-2 rounded-full font-body text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'bg-bamendou-terracotta text-bamendou-cream'
                    : 'text-bamendou-brown hover:text-bamendou-dark hover:bg-bamendou-sand/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredItems.map((item, i) => (
              <div
                key={`${item.src}-${activeCategory}`}
                className="animate-item group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
                onClick={() => openLightbox(i)}
                style={{
                  transition: 'all 400ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bamendou-dark/70 via-bamendou-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="font-body text-xs text-bamendou-cream/90">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </>
  )
}
