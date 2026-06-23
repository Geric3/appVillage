import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const structure = [
  {
    title: 'Le Chef Supérieur',
    role: 'Roi des Bamendou',
    description:
      'Le chef supérieur est la figure centrale de l\'autorité traditionnelle. Il est assisté par un conseil de notables et préside les cérémonies importantes du groupement.',
  },
  {
    title: 'Le Conseil des Notables',
    role: '« Les Sept » et « Les Neuf »',
    description:
      'Les « sept » et les « neuf » sont des dignitaires qui siègent dans les sociétés secrètes Aka\'A. Ils conseillent le chef et participent aux décisions importantes.',
  },
  {
    title: 'Le Nkembiet',
    role: 'Président du Conseil',
    description:
      'Le Nkembiet est le président du conseil des notables. Il a rang de chef de troisième degré sur le plan administratif et joue un rôle clé dans la médiation.',
  },
  {
    title: 'Les Fô-tioh',
    role: 'Sous-chefs de village',
    description:
      'Les Fô-tioh sont les sous-chefs de village qui collaborent avec les chefs de quartiers. Ils ont rang de chef de troisième degré et assurent le lien entre la chefferie et la population.',
  },
]

const subChiefdoms = [
  'Fotoula',
  'Folefock',
  'Fomewou',
  'Fossonkeng',
  'Fomessi',
]

export default function Chiefdom() {
  const ref1 = useScrollAnimation()
  const ref2 = useScrollAnimation()
  const ref3 = useScrollAnimation()

  return (
    <>
      {/* Page Header */}
      <section className="relative min-h-[50vh] max-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-chiefdom.jpg"
            alt="Chefferie de Bamendou"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-bamendou-dark/50" />
        </div>
        <div className="relative z-10 text-center px-4">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
            Découvrir
          </p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] text-bamendou-cream">
            Chefferie
          </h1>
        </div>
      </section>

      {/* Current Chief */}
      <section ref={ref1} className="py-20 md:py-32 bg-bamendou-cream">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="animate-item font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
                Chef supérieur actuel
              </p>
              <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-2">
                Sa Majesté Fo Tsidie Gabriel
              </h2>
              <p className="animate-item font-accent text-xl text-bamendou-terracotta mb-6">
                Roi des Bamendou depuis 1975
              </p>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-4">
                Fo Tsidie Gabriel est le 10<sup>e</sup> chef de la dynastie des rois Bamendou.
                Son règne, qui dure depuis plus de 50 ans, a été marqué par la préservation
                des traditions ancestrales tout en ouvrant la communauté aux réalités modernes.
              </p>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-4">
                Sous son autorité, la chefferie de Bamendou continue de jouer un rôle central
                dans la vie communautaire : résolution des conflits, préservation des coutumes,
                organisation des cérémonies traditionnelles et représentation du groupement
                auprès des autorités administratives.
              </p>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed">
                Le chef supérieur est assisté par un conseil de notables composé des
                « sept », des « neuf » et des dignitaires qui siègent dans les sociétés
                secrètes Aka&apos;A, ayant cours tous les 8 jours de la semaine bamiléké.
              </p>
            </div>
            <div className="animate-item">
              <img
                src="/images/chiefdom-portrait.jpg"
                alt="Portrait de Fo Tsidie Gabriel, chef de Bamendou"
                className="w-full max-w-md mx-auto rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Structure */}
      <section ref={ref2} className="py-20 md:py-32 bg-bamendou-sand/30">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="text-center mb-16">
            <p className="animate-item font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
              Organisation
            </p>
            <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark">
              Structure de la Chefferie
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {structure.map((item) => (
              <div
                key={item.title}
                className="animate-item bg-bamendou-cream p-8 rounded-xl border-l-[3px] border-bamendou-terracotta hover:shadow-lg transition-shadow duration-300"
              >
                <p className="font-body text-xs font-medium uppercase tracking-[0.1em] text-bamendou-terracotta mb-2">
                  {item.role}
                </p>
                <h3 className="font-display text-xl text-bamendou-dark mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-bamendou-brown leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sub-chiefdoms */}
      <section ref={ref3} className="py-20 md:py-32 bg-bamendou-cream">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="animate-item">
              <img
                src="/images/hero-chiefdom.jpg"
                alt="Architecture de la chefferie"
                className="w-full rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <p className="animate-item font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
                Territoire
              </p>
              <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-6">
                Les sous-chefferies
              </h2>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-6">
                Le groupement Bamendou est composé de plusieurs sous-chefferies qui
                constituent les fondations de l&apos;organisation territoriale. Chaque
                sous-chefferie est dirigée par un Fô-tioh (sous-chef) qui travaille
                en collaboration avec les chefs de quartiers.
              </p>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-8">
                Ces sous-chefferies, héritées des conquêtes des successeurs de Kepantan,
                perpétuent les traditions et les coutumes propres à chaque localité tout
                en reconnaissant l&apos;autorité du chef supérieur.
              </p>

              <div className="animate-item flex flex-wrap gap-3">
                {subChiefdoms.map((name) => (
                  <span
                    key={name}
                    className="px-4 py-2 bg-bamendou-sand/50 rounded-full font-body text-sm text-bamendou-dark"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-20 md:py-32 bg-bamendou-dark">
        <div className="max-w-3xl mx-auto px-4 md:px-8 lg:px-12 text-center">
          <blockquote className="animate-item">
            <p className="font-display text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.2] text-bamendou-cream italic mb-8">
              &ldquo;La chefferie est le cœur battant de notre communauté. Elle nous
              rappelle qui nous sommes, d&apos;où nous venons et vers où nous allons.&rdquo;
            </p>
            <footer className="font-body text-sm text-bamendou-sand/60">
              — Sagesse Bamiléké traditionnelle
            </footer>
          </blockquote>
        </div>
      </section>
    </>
  )
}
