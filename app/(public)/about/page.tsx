'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Clock,
  Globe,
  Users,
  Award,
  Target,
  CheckCircle2,
  Ship,
  FileCheck,
  Warehouse,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { targetCountries } from '@/lib/data';

const stats = [
  { value: '500+', label: 'Véhicules Livrés' },
  { value: '5', label: 'Pays Africains' },
  { value: '10+', label: 'Années d\'Expérience' },
  { value: '98%', label: 'Clients Satisfaits' },
];

const values = [
  {
    icon: ShieldCheck,
    title: 'Assurance Qualité',
    description:
      'Chaque véhicule subit une inspection rigoureuse avant l\'exportation pour garantir nos standards élevés.',
  },
  {
    icon: Users,
    title: 'Client d\'Abord',
    description:
      'Nous priorisons les besoins de nos clients et offrons un service personnalisé tout au long du processus d\'achat.',
  },
  {
    icon: Award,
    title: 'Fiabilité',
    description:
      'Notre historique parle de lui-même. Nous tenons nos promesses, à chaque fois.',
  },
  {
    icon: Target,
    title: 'Transparence',
    description:
      'Prix clairs, communication honnête, et aucuns frais cachés. Ce que vous voyez, c\'est ce que vous obtenez.',
  },
];

const processSteps = [
  {
    step: 1,
    title: 'Sélection du Véhicule',
    description:
      'Nous sourçons les véhicules directement auprès de fabricants et concessionnaires chinois agréés, garantissant authenticité et qualité.',
    icon: FileCheck,
  },
  {
    step: 2,
    title: 'Inspection Qualité',
    description:
      'Chaque véhicule passe une inspection complète de 100 points couvrant la mécanique, la carrosserie et la documentation.',
    icon: ShieldCheck,
  },
  {
    step: 3,
    title: 'Traitement Export',
    description:
      'Nous gérons toute la documentation d\'exportation, le dédouanement et les exigences de conformité depuis la Chine.',
    icon: Warehouse,
  },
  {
    step: 4,
    title: 'Expédition Internationale',
    description:
      'Les véhicules sont conteneurisés en toute sécurité et expédiés via des partenaires maritimes de confiance vers les ports africains.',
    icon: Ship,
  },
  {
    step: 5,
    title: 'Dédouanement Import',
    description:
      'Nos partenaires locaux assistent pour la documentation d\'importation, les droits de douane et la conformité réglementaire.',
    icon: FileCheck,
  },
  {
    step: 6,
    title: 'Livraison',
    description:
      'Votre véhicule est livré à votre domicile ou à un point de collecte désigné dans votre pays.',
    icon: Truck,
  },
];

const whyChooseUs = [
  'Partenariats directs avec les fabricants chinois',
  'Prix compétitifs sans intermédiaires',
  'Inspection et certification complètes des véhicules',
  'Assistance complète pour la documentation et les formalités',
  'Options de paiement sécurisées',
  'Gestion logistique de bout en bout',
  'Support après-vente et options de garantie',
  'Équipe de service client multilingue',
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20 lg:pt-24">
      {/* Hero Section */}
      <section className="relative py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&auto=format&fit=crop"
            alt="À Propos de SINO CARS"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              À Propos
            </span>
            <h1 className="mt-3 text-3xl lg:text-5xl font-bold text-foreground leading-tight">
              Votre Partenaire de Confiance pour{' '}
              <span className="text-primary">l&apos;Importation de Véhicules Chinois</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              SINO CARS fait le lien entre l&apos;industrie automobile chinoise de classe mondiale
              et le marché africain en pleine croissance. Nous rendons l&apos;importation de véhicules
              premium de Chine vers votre porte en Afrique facile, sûre et abordable.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl lg:text-4xl font-bold text-primary-foreground">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-primary-foreground/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Notre Histoire
              </span>
              <h2 className="mt-3 text-2xl lg:text-3xl font-bold text-foreground">
                Construire des Ponts Entre Continents
              </h2>
              <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Fondée avec la vision de démocratiser l&apos;accès aux véhicules de qualité,
                  SINO CARS est devenue un leader de l&apos;importation d&apos;automobiles chinoises
                  vers le continent africain.
                </p>
                <p>
                  Nous avons reconnu la demande croissante de véhicules abordables et fiables
                  en Afrique et la valeur incroyable offerte par les constructeurs automobiles
                  chinois. En établissant des partenariats directs avec les fabricants et en
                  construisant un réseau logistique robuste, nous avons rendu possible pour les
                  clients du Mali, Bénin, Côte d&apos;Ivoire, Cameroun et Togo d&apos;accéder à des
                  véhicules premium à des prix compétitifs.
                </p>
                <p>
                  Notre équipe combine une expertise approfondie dans le commerce automobile,
                  la logistique internationale et le service client pour offrir une expérience
                  d&apos;achat inégalée.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop"
                alt="Équipe SINO CARS"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Nos Valeurs
            </span>
            <h2 className="mt-3 text-2xl lg:text-3xl font-bold text-foreground">
              Ce Que Nous Défendons
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-border/50 text-center">
                <CardContent className="p-6">
                  <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="process" className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Notre Processus
            </span>
            <h2 className="mt-3 text-2xl lg:text-3xl font-bold text-foreground">
              De la Chine à Votre Porte
            </h2>
            <p className="mt-4 text-muted-foreground">
              Nous avons rationalisé l&apos;ensemble du processus d&apos;importation pour rendre
              votre expérience fluide et sans stress.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step) => (
              <Card key={step.step} className="border-border/50 relative">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="h-12 w-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                        {step.step}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&auto=format&fit=crop"
                alt="Pourquoi choisir SINO CARS"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                Pourquoi SINO CARS
              </span>
              <h2 className="mt-3 text-2xl lg:text-3xl font-bold text-foreground">
                Votre Avantage Avec Nous
              </h2>
              <div className="mt-8 grid gap-3">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Delivery Countries */}
      <section id="shipping" className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wider">
              Couverture
            </span>
            <h2 className="mt-3 text-2xl lg:text-3xl font-bold text-foreground">
              Nous Livrons à Travers l&apos;Afrique
            </h2>
            <p className="mt-4 text-muted-foreground">
              Notre réseau logistique couvre les principaux ports et villes d&apos;Afrique
              de l&apos;Ouest et Centrale.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {targetCountries.map((country) => (
              <Card
                key={country.name}
                className="border-border/50 hover:border-primary/30 transition-colors"
              >
                <CardContent className="p-6 flex items-center gap-4">
                  <span className="text-4xl">{country.flag}</span>
                  <span className="font-medium text-foreground">
                    {country.name}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-primary-foreground mb-6">
              Prêt à Importer Votre Véhicule de Rêve ?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Parcourez notre collection ou contactez-nous pour discuter de vos
              besoins spécifiques. Notre équipe est prête à vous aider.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/vehicles">
                <Button size="lg" variant="secondary">
                  Voir les Véhicules
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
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
