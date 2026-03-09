'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Trash2,
  ShoppingCart,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
  Package,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCartStore, generateWhatsAppMessage } from '@/lib/cart-store';

const WHATSAPP_NUMBER = '8613265044918';

const categoryLabels: Record<string, string> = {
  SUV: 'SUV',
  Sedan: 'Berline',
  Pickup: 'Pickup',
  Luxury: 'Luxe',
};

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, clearCart, getTotalPrice } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleOrderViaWhatsApp = () => {
    const message = generateWhatsAppMessage(items);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
  };

  if (!mounted) {
    return (
      <div className="min-h-screen pt-20 lg:pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 w-48 bg-muted rounded mb-8" />
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-40 bg-muted rounded-lg" />
                ))}
              </div>
              <div className="h-64 bg-muted rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-20 lg:pt-24 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center py-16">
            <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
              <ShoppingCart className="h-10 w-10 text-muted-foreground" />
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Votre Panier est Vide
            </h1>
            <p className="text-muted-foreground mb-8">
              Il semble que vous n&apos;ayez pas encore ajouté de véhicules à votre panier.
              Parcourez notre collection pour trouver votre voiture idéale.
            </p>
            <Link href="/vehicles">
              <Button size="lg">
                Voir les Véhicules
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="py-6 lg:py-8">
          <Link
            href="/vehicles"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continuer les Achats
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
                Panier
              </h1>
              <p className="text-muted-foreground mt-1">
                {items.length} véhicule{items.length !== 1 ? 's' : ''} dans votre panier
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearCart}
              className="text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="mr-2 h-4 w-4" />
              Vider le Panier
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.vehicle.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex flex-col sm:flex-row">
                    {/* Image */}
                    <div className="relative aspect-[4/3] sm:aspect-square sm:w-48 flex-shrink-0">
                      <Image
                        src={item.vehicle.images[0]}
                        alt={item.vehicle.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute top-2 left-2">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
                          {categoryLabels[item.vehicle.category] || item.vehicle.category}
                        </span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="flex-1 p-4 sm:p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <Link
                              href={`/vehicles/${item.vehicle.id}`}
                              className="text-lg font-semibold text-foreground hover:text-primary transition-colors"
                            >
                              {item.vehicle.name}
                            </Link>
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.vehicle.specifications.year} •{' '}
                              {item.vehicle.specifications.fuelType}
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeItem(item.vehicle.id)}
                            className="text-muted-foreground hover:text-destructive flex-shrink-0"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Supprimer</span>
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                          {item.vehicle.shortDescription}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Package className="h-4 w-4" />
                          <span>Qté : {item.quantity}</span>
                        </div>
                        <p className="text-xl font-bold text-primary">
                          {item.vehicle.price.toLocaleString('fr-FR')} Fcfa
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">
                  Récapitulatif de la Commande
                </h2>

                <div className="space-y-3 mb-6">
                  {items.map((item) => (
                    <div
                      key={item.vehicle.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-muted-foreground truncate max-w-[60%]">
                        {item.vehicle.name}
                      </span>
                      <span className="text-foreground font-medium">
                        {item.vehicle.price.toLocaleString('fr-FR')} Fcfa
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 mb-6">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Sous-total</span>
                    <span className="text-foreground">
                      {getTotalPrice().toLocaleString('fr-FR')} Fcfa
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Livraison</span>
                    <span className="text-muted-foreground">
                      Calculée séparément
                    </span>
                  </div>
                </div>

                <div className="border-t border-border pt-4 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold text-foreground">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-primary">
                      {getTotalPrice().toLocaleString('fr-FR')} Fcfa
                    </span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                  onClick={handleOrderViaWhatsApp}
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Commander via WhatsApp
                </Button>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  Vous serez redirigé vers WhatsApp avec les détails de votre commande.
                  Notre équipe répondra sous 24 heures.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
