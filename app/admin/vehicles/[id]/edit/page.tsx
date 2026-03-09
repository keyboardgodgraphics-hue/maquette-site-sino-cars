'use client';

import { useEffect, useState } from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { VehicleForm } from '@/components/vehicle-form';
import { useAdminStore } from '@/lib/admin-store';

export default function EditVehiclePage() {
  const params = useParams();
  const [mounted, setMounted] = useState(false);
  const vehicles = useAdminStore((state) => state.vehicles);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="max-w-4xl mx-auto animate-pulse space-y-6">
        <div className="h-8 w-32 bg-muted rounded" />
        <div className="h-6 w-48 bg-muted rounded" />
        <div className="h-96 bg-muted rounded-lg" />
      </div>
    );
  }

  const vehicle = vehicles.find((v) => v.id === params.id);

  if (!vehicle) {
    notFound();
  }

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
        <h1 className="text-2xl font-bold text-foreground">Modifier le Véhicule</h1>
        <p className="text-muted-foreground">
          Mettre à jour les détails de {vehicle.name}.
        </p>
      </div>

      <VehicleForm vehicle={vehicle} isEditing />
    </div>
  );
}
