'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { VehicleForm } from '@/components/vehicle-form';

export default function NewVehiclePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/admin/vehicles"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux Véhicules
        </Link>
        <h1 className="text-2xl font-bold text-foreground">Ajouter un Nouveau Véhicule</h1>
        <p className="text-muted-foreground">
          Remplissez les détails ci-dessous pour ajouter un nouveau véhicule à votre catalogue.
        </p>
      </div>

      <VehicleForm />
    </div>
  );
}
