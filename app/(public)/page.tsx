'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Clock,
  Globe,
  Star,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { VehicleCard } from '@/components/vehicle-card';
import { vehicles, testimonials, targetCountries } from '@/lib/data';

const processSteps = [
  {
    step: '01',
    title: 'Parcourir & Sélectionner',
    description:
      'Explorez notre collection de véhicules chinois premium et choisissez celui qui correspond parfaitement à vos besoins.',
    icon: Globe,
  },
  {
    step: '02',
    title: 'Passer Commande',
    description:
      'Ajoutez les véhicules à votre panier et soumettez votre commande via WhatsApp. Notre équipe confirmera la disponibilité et le prix.',
    icon: Clock,
  },
  {
    step: '03',
    title: 'Paiement Sécurisé',
    description:
      'Effectuez votre paiement via nos canaux sécurisés. Nous offrons des options de paiement flexibles adaptées à vos besoins.',
    icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'Livraison en Afrique',
    description:
      'Nous gérons toute la logistique, les douanes et l\'expédition. Votre véhicule arrive en toute sécurité dans votre pays de destination.',
    icon: Truck,
  },
];

const trustFeatures = [
  {
    icon: ShieldCheck,
    title: 'Véhicules Vérifiés',
    description: 'Chaque véhicule subit une inspection qualité rigoureuse avant l\'exportation.',
  },
  {
    icon: Truck,
    title: 'Livraison Rapide',
    description: 'Des itinéraires d\'expédition efficaces assurent une livraison rapide à toutes les destinations.',
  },
  {
    icon: Globe,
    title: 'Couverture Africaine',
    description: 'Nous livrons au Mali, Bénin, Côte d\'Ivoire, Cameroun et Togo.',
  },
];

export default function HomePage() {
  const featuredVehicles = vehicles.filter((v) => v.featured).slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1920&auto=format&fit=crop"
            alt="Voiture de luxe"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        </div>

        <div className="relative z-10 container mx-auto px-4 lg:px-8 pt-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-white/90">
                Approuvé par des clients à travers l&apos;Afrique
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Importez des{' '}
              <span className="text-primary">Voitures Premium</span>
              <br />
              de Chine vers l&apos;Afrique
            </h1>

            <p className="text-lg lg:text-xl text-white/80 mb-8 max-w-xl leading-relaxed">
              Découvrez des véhicules de qualité à des prix compétitifs. SINO CARS est votre
              partenaire de confiance pour l&apos;importation automobile fiable au Mali, Bénin,
              Côte d&apos;Ivoire, Cameroun et Togo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/vehicles">
                <Button size="lg" className="w-full sm:w-auto text-base px-8">
                  Voir les Véhicules
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white hover:text-foreground"
                >
                  Comment ça marche
                </Button>
              </Link>
            </div>

            {/* Delivery Countries */}
            <div className="mt-12 flex flex-wrap items-center gap-4">
              <span className="text-sm text-white/60">Livraison vers :</span>
              {targetCountries.map((country) => (
                <span
                  key={country.name}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-sm text-white/90"
                >
                  <span>{country.flag}</span>
                  {country.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="flex flex-col items-center gap-2 text-white/60">
            <span className="text-xs uppercase tracking-widest">Défiler</span>
            <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
              <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustFeatures.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Processus Simple
            </span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-foreground">
              Comment ça Marche
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Nous avons simplifié le processus d&apos;importation pour rendre l&apos;achat
              de votre véhicule de rêve depuis la Chine aussi facile que possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="relative group">
                <Card className="h-full border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                        {step.step}
                      </span>
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <step.icon className="h-5 w-5 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ChevronRight className="h-6 w-6 text-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Notre Collection
              </span>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-foreground">
                Véhicules en Vedette
              </h2>
              <p className="mt-3 text-muted-foreground max-w-xl">
                Explorez notre sélection de véhicules chinois premium
                prêts pour l&apos;exportation vers l&apos;Afrique.
              </p>
            </div>
            <Link href="/vehicles">
              <Button variant="outline" className="group">
                Voir Tous les Véhicules
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Témoignages
            </span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold text-foreground">
              Ce que Disent Nos Clients
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Rejoignez des centaines de clients satisfaits qui ont fait confiance à SINO CARS
              pour leurs importations de véhicules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="border-border/50 hover:border-primary/30 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    &laquo;{testimonial.content}&raquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {testimonial.country}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.1)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.1)_75%)] bg-[length:60px_60px]" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground mb-6">
              Prêt à Trouver Votre Véhicule Idéal ?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
              Parcourez notre vaste collection de véhicules chinois premium et
              commencez votre aventure d&apos;importation dès aujourd&apos;hui. Notre équipe est prête
              à vous accompagner à chaque étape.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/vehicles">
                <Button
                  size="lg"
                  variant="secondary"
                  className="w-full sm:w-auto text-base px-8"
                >
                  Voir les Véhicules
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base px-8 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  Nous Contacter
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
