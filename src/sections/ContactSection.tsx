import { useState } from 'react'
import { FadeIn } from '@/components/FadeIn'
import { SectionLabel } from '@/components/SectionLabel'
import { GoldLine } from '@/components/GoldLine'
import { PillButton } from '@/components/PillButton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { siteContent } from '@/data/content'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

interface FormData {
  name: string
  email: string
  phone: string
  projectType: string
  message: string
}

export function ContactSection() {
  const { contact } = siteContent
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Client-side only — show success state
    setSubmitted(true)
  }

  const inputClass =
    'w-full font-body text-base text-charcoal bg-transparent border border-charcoal/40 px-4 py-3 focus:outline-none focus:border-charcoal transition-colors duration-200 placeholder:text-charcoal/40'

  return (
    <section id="contact" className="bg-warm-cream section-padding">
      <div className="container-lumina">
        <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-16">
          {/* Left — Form */}
          <FadeIn className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <SectionLabel>{contact.label}</SectionLabel>
              <h2 className="font-display text-4xl md:text-5xl text-charcoal leading-tight whitespace-pre-line">
                {contact.heading}
              </h2>
              <GoldLine width="80px" />
            </div>

            <p className="font-body text-charcoal/70 leading-relaxed">
              {contact.description}
            </p>

            {submitted ? (
              <div className="bg-sage-green/20 border border-sage-green/40 p-8 text-center">
                <p className="font-display text-2xl text-charcoal mb-2">Thank you.</p>
                <p className="font-body text-charcoal/70">
                  We've received your enquiry and will be in touch within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">Full Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={formData.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="sr-only">Email Address</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="sr-only">Phone Number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-project-type" className="sr-only">Project Type</label>
                    <Select
                      onValueChange={(v) =>
                        setFormData((prev) => ({ ...prev, projectType: v }))
                      }
                    >
                      <SelectTrigger id="contact-project-type" className="h-12">
                        <SelectValue placeholder="Project Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {contact.projectTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    placeholder="Tell us about your project *"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div>
                  <PillButton
                    type="submit"
                    variant="filled"
                    className="hover:bg-gold hover:border-gold w-full md:w-auto"
                  >
                    Send Enquiry
                  </PillButton>
                </div>
              </form>
            )}
          </FadeIn>

          {/* Right — Studio info */}
          <FadeIn delay={0.2} className="flex flex-col gap-10">
            <div className="image-zoom-container aspect-[4/3] overflow-hidden">
              <img
                src="/images/contact-studio.jpg"
                alt="Lumina Interiors studio space"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="flex flex-col gap-6">
              <h3 className="font-display text-2xl text-charcoal">
                {contact.studioInfo.heading}
              </h3>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" aria-hidden="true" />
                  <p className="font-body text-sm text-charcoal/70 whitespace-pre-line leading-relaxed">
                    {contact.studioInfo.address}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${contact.studioInfo.phone}`}
                    className="font-body text-sm text-charcoal/70 hover:text-gold transition-colors duration-200"
                  >
                    {contact.studioInfo.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${contact.studioInfo.email}`}
                    className="font-body text-sm text-charcoal/70 hover:text-gold transition-colors duration-200"
                  >
                    {contact.studioInfo.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-gold flex-shrink-0" aria-hidden="true" />
                  <p className="font-body text-sm text-charcoal/70">
                    {contact.studioInfo.hours}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
