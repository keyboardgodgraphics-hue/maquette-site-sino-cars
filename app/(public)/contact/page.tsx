'use client';

import { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Facebook,
  Instagram,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { TikTok } from '@/components/icons/tiktok';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { targetCountries } from '@/lib/data';

const WHATSAPP_NUMBER = '8613265044918';

const contactInfo = [
  {
    icon: Phone,
    title: 'Téléphone',
    details: ['+86 132 6504 4918'],
  },
  {
    icon: Mail,
    title: 'Email',
    details: ['contact@sinocars.com', 'ventes@sinocars.com'],
  },
  {
    icon: MapPin,
    title: 'Bureaux',
    details: ['Guangzhou, Chine', 'Abidjan, Côte d\'Ivoire'],
  },
  {
    icon: Clock,
    title: 'Heures d\'Ouverture',
    details: ['Lun - Ven : 9h00 - 18h00', 'Sam : 9h00 - 13h00'],
  },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'TikTok', icon: TikTok, href: '#' },
];

const faqs = [
  {
    question: 'Combien de temps prend la livraison ?',
    answer:
      'La livraison prend généralement 4 à 6 semaines selon le pays de destination et l\'encombrement des ports. Nous fournissons des informations de suivi tout au long du parcours.',
  },
  {
    question: 'Quels modes de paiement acceptez-vous ?',
    answer:
      'Nous acceptons les virements bancaires, Western Union et les paiements par mobile money. Un acompte est requis pour confirmer votre commande, le solde étant dû avant l\'expédition.',
  },
  {
    question: 'Les véhicules sont-ils couverts par une garantie ?',
    answer:
      'Oui, tous les véhicules neufs sont couverts par la garantie du fabricant. Nous proposons également des options de garantie étendue pour plus de tranquillité.',
  },
  {
    question: 'Gérez-vous le dédouanement ?',
    answer:
      'Nous assistons avec la documentation d\'exportation depuis la Chine. Le dédouanement à l\'importation dans votre pays est géré par nos partenaires locaux ou peut être géré par vous avec nos conseils.',
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({
      name: '',
      email: '',
      phone: '',
      country: '',
      message: '',
    });
  };

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      'Bonjour SINO CARS ! Je souhaite me renseigner sur vos véhicules et services.'
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Contactez-nous
            </span>
            <h1 className="mt-3 text-3xl lg:text-4xl font-bold text-foreground">
              Entrez en Contact
            </h1>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Vous avez des questions sur nos véhicules ou le processus d&apos;importation ?
              Notre équipe est là pour vous aider. Contactez-nous par téléphone, email ou envoyez-nous un message.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-6 lg:p-8">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        Message Envoyé avec Succès !
                      </h3>
                      <p className="text-muted-foreground mb-6">
                        Merci de nous avoir contactés. Notre équipe répondra
                        sous 24 heures.
                      </p>
                      <Button onClick={() => setIsSubmitted(false)}>
                        Envoyer un Autre Message
                      </Button>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-xl font-semibold text-foreground mb-6">
                        Envoyez-nous un Message
                      </h2>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Nom Complet</Label>
                            <Input
                              id="name"
                              placeholder="Jean Dupont"
                              value={formState.name}
                              onChange={(e) =>
                                setFormState({ ...formState, name: e.target.value })
                              }
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Adresse Email</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="jean@exemple.com"
                              value={formState.email}
                              onChange={(e) =>
                                setFormState({ ...formState, email: e.target.value })
                              }
                              required
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="phone">Numéro de Téléphone</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="Votre numéro de téléphone"
                              value={formState.phone}
                              onChange={(e) =>
                                setFormState({ ...formState, phone: e.target.value })
                              }
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="country">Pays</Label>
                            <Select
                              value={formState.country}
                              onValueChange={(value) =>
                                setFormState({ ...formState, country: value })
                              }
                            >
                              <SelectTrigger id="country">
                                <SelectValue placeholder="Sélectionnez votre pays" />
                              </SelectTrigger>
                              <SelectContent>
                                {targetCountries.map((country) => (
                                  <SelectItem key={country.name} value={country.name}>
                                    {country.flag} {country.name}
                                  </SelectItem>
                                ))}
                                <SelectItem value="Other">Autre</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message</Label>
                          <Textarea
                            id="message"
                            placeholder="Parlez-nous de vos besoins, questions ou du véhicule qui vous intéresse..."
                            rows={5}
                            value={formState.message}
                            onChange={(e) =>
                              setFormState({ ...formState, message: e.target.value })
                            }
                            required
                          />
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          className="w-full sm:w-auto"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                              Envoi en cours...
                            </>
                          ) : (
                            <>
                              <Send className="mr-2 h-5 w-5" />
                              Envoyer le Message
                            </>
                          )}
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Contact Info Sidebar */}
            <div className="space-y-6">
              {/* WhatsApp Card */}
              <Card className="bg-green-50 border-green-200">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-12 w-12 rounded-full bg-green-500 flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">
                        WhatsApp
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Réponse la plus rapide
                      </p>
                    </div>
                  </div>
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={handleWhatsAppContact}
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Discuter sur WhatsApp
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card>
                <CardContent className="p-6 space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">
                          {info.title}
                        </h3>
                        {info.details.map((detail, i) => (
                          <p key={i} className="text-sm text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Social Links */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-medium text-foreground mb-4">
                    Suivez-nous
                  </h3>
                  <div className="flex gap-3">
                    {socialLinks.map((link) => (
                      <a
                        key={link.name}
                        href={link.href}
                        className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        <link.icon className="h-5 w-5" />
                        <span className="sr-only">{link.name}</span>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="mt-3 text-2xl lg:text-3xl font-bold text-foreground">
              Questions Fréquemment Posées
            </h2>
          </div>

          <div className="max-w-3xl mx-auto grid gap-4">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
