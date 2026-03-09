'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import {
  ArrowLeft,
  ShoppingCart,
  MessageCircle,
  Check,
  Fuel,
  Users,
  Gauge,
  Calendar,
  Settings,
  Zap,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { VehicleCard } from '@/components/vehicle-card';
import { vehicles } from '@/lib/data';
import { useCartStore } from '@/lib/cart-store';
import { cn } from '@/lib/utils';

const WHATSAPP_NUMBER = '8613265044918';

const categoryLabels: Record<string, string> = {
  SUV: 'SUV',
  Sedan: 'Berline',
  Pickup: 'Pickup',
  Luxury: 'Luxe',
};

export default function VehicleDetailPage() {
  const params = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const vehicle = vehicles.find((v) => v.id === params.id);

  if (!vehicle) {
    notFound();
  }

  const relatedVehicles = vehicles
    .filter((v) => v.category === vehicle.category && v.id !== vehicle.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addItem(vehicle);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      `Bonjour SINO CARS ! Je suis intéressé(e) par le ${vehicle.name} au prix de ${vehicle.price.toLocaleString('fr-FR')} Fcfa. Veuillez me fournir plus d'informations sur la disponibilité et la livraison.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  const specifications = [
    { label: 'Moteur', value: vehicle.specifications.engine, icon: Settings },
    {
      label: 'Transmission',
      value: vehicle.specifications.transmission,
      icon: Gauge,
    },
    { label: 'Carburant', value: vehicle.specifications.fuelType, icon: Fuel },
    {
      label: 'Places',
      value: `${vehicle.specifications.seatingCapacity} Passagers`,
      icon: Users,
    },
    {
      label: 'Puissance',
      value: vehicle.specifications.horsepower,
      icon: Zap,
    },
    {
      label: 'Vitesse Max',
      value: vehicle.specifications.topSpeed,
      icon: Gauge,
    },
    {
      label: 'Année',
      value: vehicle.specifications.year.toString(),
      icon: Calendar,
    },
  ];

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Breadcrumb */}
        <div className="py-4 lg:py-6">
          <Link
            href="/vehicles"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Retour aux Véhicules
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-muted">
              <Image
                src={vehicle.images[selectedImage]}
                alt={vehicle.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute top-4 left-4">
                <span className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-primary text-primary-foreground">
                  {categoryLabels[vehicle.category] || vehicle.category}
                </span>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-3 gap-3">
              {vehicle.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    'relative aspect-[4/3] rounded-lg overflow-hidden transition-all duration-200',
                    selectedImage === index
                      ? 'ring-2 ring-primary ring-offset-2'
                      : 'opacity-70 hover:opacity-100'
                  )}
                >
                  <Image
                    src={image}
                    alt={`${vehicle.name} vue ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Vehicle Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-sm text-muted-foreground">
                  {vehicle.specifications.year}
                </span>
                {vehicle.featured && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-accent text-accent-foreground">
                    En vedette
                  </span>
                )}
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                {vehicle.name}
              </h1>
              <p className="text-muted-foreground leading-relaxed">
                {vehicle.description}
              </p>
            </div>

            {/* Price */}
            <div className="py-6 border-y border-border">
              <p className="text-sm text-muted-foreground mb-1">
                À partir de
              </p>
              <p className="text-4xl font-bold text-primary">
                {vehicle.price.toLocaleString('fr-FR')} Fcfa
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Prix du véhicule. Frais de livraison calculés séparément.
              </p>
            </div>

            {/* Specifications Grid */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Caractéristiques
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {specifications.map((spec, index) => (
                  <Card key={index} className="border-border/50">
                    <CardContent className="p-4 flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <spec.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          {spec.label}
                        </p>
                        <p className="text-sm font-medium text-foreground">
                          {spec.value}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                size="lg"
                className="flex-1"
                onClick={handleAddToCart}
                disabled={isAdded}
              >
                {isAdded ? (
                  <>
                    <Check className="mr-2 h-5 w-5" />
                    Ajouté au Panier
                  </>
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    Ajouter au Panier
                  </>
                )}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1 border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
                onClick={handleWhatsAppContact}
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                Contacter via WhatsApp
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-500" />
                Qualité Vérifiée
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-500" />
                Transaction Sécurisée
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-500" />
                Livraison à Domicile
              </div>
            </div>
          </div>
        </div>

        {/* Related Vehicles */}
        {relatedVehicles.length > 0 && (
          <section className="mt-16 lg:mt-24">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                  Véhicules Similaires
                </h2>
                <p className="text-muted-foreground mt-1">
                  D&apos;autres {categoryLabels[vehicle.category] || vehicle.category}s qui pourraient vous plaire
                </p>
              </div>
              <Link href={`/vehicles?category=${vehicle.category}`}>
                <Button variant="outline" size="sm">
                  Voir Tous
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedVehicles.map((v) => (
                <VehicleCard key={v.id} vehicle={v} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
