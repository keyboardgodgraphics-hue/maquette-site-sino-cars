'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fuel, Users, Gauge } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Vehicle } from '@/lib/types';
import { cn } from '@/lib/utils';

interface VehicleCardProps {
  vehicle: Vehicle;
  className?: string;
}

const categoryLabels: Record<string, string> = {
  SUV: 'SUV',
  Sedan: 'Berline',
  Pickup: 'Pickup',
  Luxury: 'Luxe',
};

export function VehicleCard({ vehicle, className }: VehicleCardProps) {
  return (
    <Card
      className={cn(
        'group overflow-hidden border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5',
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={vehicle.images[0]}
          alt={vehicle.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
            {categoryLabels[vehicle.category] || vehicle.category}
          </span>
        </div>
        {vehicle.featured && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground">
              En vedette
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-lg text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {vehicle.name}
          </h3>
          <span className="text-xs text-muted-foreground">
            {vehicle.specifications.year}
          </span>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {vehicle.shortDescription}
        </p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <div className="flex items-center gap-1">
            <Fuel className="h-3.5 w-3.5" />
            <span>{vehicle.specifications.fuelType}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            <span>{vehicle.specifications.seatingCapacity} places</span>
          </div>
          <div className="flex items-center gap-1">
            <Gauge className="h-3.5 w-3.5" />
            <span>{vehicle.specifications.horsepower}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">À partir de</p>
            <p className="text-xl font-bold text-primary">
              {vehicle.price.toLocaleString('fr-FR')} Fcfa
            </p>
          </div>
          <Link href={`/vehicles/${vehicle.id}`}>
            <Button size="sm" className="group/btn">
              Voir Détails
              <svg
                className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
