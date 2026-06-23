import { useState } from 'react'
import { Mail, Phone, MapPin, Send, MessageCircle, Facebook } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function Contact() {
  const ref = useScrollAnimation()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    // In a real app, this would send to the backend
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <>
      {/* Page Header */}
      <section className="relative min-h-[50vh] max-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-contact.jpg"
            alt="Contact Bamendou"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-bamendou-dark/50" />
        </div>
        <div className="relative z-10 text-center px-4">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-bamendou-terracotta mb-4">
            Prenez contact
          </p>
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1] text-bamendou-cream">
            Contact
          </h1>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section ref={ref} className="py-20 md:py-32 bg-bamendou-cream">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Contact Info */}
            <div>
              <p className="animate-item font-accent text-2xl md:text-3xl text-bamendou-terracotta mb-4">
                Nous sommes à votre écoute
              </p>
              <h2 className="animate-item font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-[1.15] text-bamendou-dark mb-6">
                Contactez la communauté Bamendou
              </h2>
              <p className="animate-item font-body text-bamendou-brown leading-relaxed mb-10">
                Que vous soyez un ressortissant de Bamendou vivant à l&apos;étranger,
                un chercheur intéressé par notre culture, ou simplement curieux de
                découvrir notre communauté, nous serions ravis d&apos;échanger avec vous.
              </p>

              <div className="space-y-6">
                <div className="animate-item flex items-start gap-4">
                  <div className="w-11 h-11 bg-bamendou-terracotta/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-bamendou-terracotta" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-bamendou-dark mb-1">
                      Adresse
                    </p>
                    <p className="font-body text-sm text-bamendou-brown">
                      Groupement Bamendou<br />
                      Arrondissement de Penka-Michel<br />
                      Département de la Menoua, Région de l&apos;Ouest<br />
                      Cameroun
                    </p>
                  </div>
                </div>

                <div className="animate-item flex items-start gap-4">
                  <div className="w-11 h-11 bg-bamendou-terracotta/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail size={20} className="text-bamendou-terracotta" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-bamendou-dark mb-1">
                      Email
                    </p>
                    <a
                      href="mailto:contact@bamendou.org"
                      className="font-body text-sm text-bamendou-brown hover:text-bamendou-terracotta transition-colors"
                    >
                      contact@bamendou.org
                    </a>
                  </div>
                </div>

                <div className="animate-item flex items-start gap-4">
                  <div className="w-11 h-11 bg-bamendou-terracotta/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone size={20} className="text-bamendou-terracotta" />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-bamendou-dark mb-1">
                      Téléphone
                    </p>
                    <a
                      href="tel:+237674147653"
                      className="font-body text-sm text-bamendou-brown hover:text-bamendou-terracotta transition-colors"
                    >
                      +237 674 147 653
                    </a>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="animate-item mt-10">
                <p className="font-body text-sm font-semibold text-bamendou-dark mb-4">
                  Suivez-nous
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-bamendou-dark flex items-center justify-center text-bamendou-cream hover:bg-bamendou-terracotta transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <Facebook size={18} />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-bamendou-dark flex items-center justify-center text-bamendou-cream hover:bg-bamendou-terracotta transition-colors duration-300"
                    aria-label="WhatsApp"
                  >
                    <MessageCircle size={18} />
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="animate-item">
              <div className="bg-bamendou-surface p-8 md:p-10 rounded-2xl">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-bamendou-olive/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Send size={28} className="text-bamendou-olive" />
                    </div>
                    <h3 className="font-display text-2xl text-bamendou-dark mb-3">
                      Message envoyé !
                    </h3>
                    <p className="font-body text-bamendou-brown">
                      Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-body text-sm font-medium text-bamendou-dark mb-2"
                      >
                        Nom complet
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-bamendou-cream border border-bamendou-sand rounded-lg font-body text-sm text-bamendou-dark placeholder:text-bamendou-muted focus:outline-none focus:border-bamendou-terracotta focus:ring-1 focus:ring-bamendou-terracotta transition-colors"
                        placeholder="Votre nom"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block font-body text-sm font-medium text-bamendou-dark mb-2"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-bamendou-cream border border-bamendou-sand rounded-lg font-body text-sm text-bamendou-dark placeholder:text-bamendou-muted focus:outline-none focus:border-bamendou-terracotta focus:ring-1 focus:ring-bamendou-terracotta transition-colors"
                        placeholder="votre@email.com"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block font-body text-sm font-medium text-bamendou-dark mb-2"
                      >
                        Sujet
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-bamendou-cream border border-bamendou-sand rounded-lg font-body text-sm text-bamendou-dark focus:outline-none focus:border-bamendou-terracotta focus:ring-1 focus:ring-bamendou-terracotta transition-colors"
                      >
                        <option value="">Sélectionnez un sujet</option>
                        <option value="general">Question générale</option>
                        <option value="culture">Culture et traditions</option>
                        <option value="tourism">Visite et tourisme</option>
                        <option value="diaspora">Ressortissants de la diaspora</option>
                        <option value="partnership">Partenariat</option>
                        <option value="other">Autre</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block font-body text-sm font-medium text-bamendou-dark mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-bamendou-cream border border-bamendou-sand rounded-lg font-body text-sm text-bamendou-dark placeholder:text-bamendou-muted focus:outline-none focus:border-bamendou-terracotta focus:ring-1 focus:ring-bamendou-terracotta transition-colors resize-none"
                        placeholder="Votre message..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-bamendou-terracotta text-bamendou-cream rounded-full font-body text-sm font-semibold hover:bg-[#A84D1F] hover:scale-[1.02] transition-all duration-300"
                    >
                      Envoyer le message
                      <Send size={16} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="py-20 md:py-24 bg-bamendou-sand/30">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12">
          <div className="text-center mb-10">
            <h2 className="animate-item font-display text-2xl text-bamendou-dark mb-3">
              Localisation
            </h2>
            <p className="animate-item font-body text-bamendou-brown">
              Bamendou se trouve dans l&apos;arrondissement de Penka-Michel, département de la Menoua, région de l&apos;Ouest du Cameroun.
            </p>
          </div>
          <div className="animate-item bg-bamendou-surface rounded-2xl overflow-hidden aspect-[21/9] flex items-center justify-center">
            <div className="text-center">
              <MapPin size={40} className="text-bamendou-terracotta mx-auto mb-3" />
              <p className="font-body text-sm text-bamendou-brown">
                Coordonnées : 5°22&apos;30&quot;N — 10°07&apos;30&quot;E
              </p>
              <p className="font-body text-xs text-bamendou-muted mt-1">
                Région de l&apos;Ouest · Cameroun
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
