'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Image as ImageIcon, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Vehicle } from '@/lib/types';
import { useAdminStore } from '@/lib/admin-store';

interface VehicleFormProps {
  vehicle?: Vehicle;
  isEditing?: boolean;
}

const categories = [
  { value: 'SUV', label: 'SUV' },
  { value: 'Sedan', label: 'Berline' },
  { value: 'Pickup', label: 'Pickup' },
  { value: 'Luxury', label: 'Luxe' },
] as const;

const fuelTypes = [
  { value: 'Petrol', label: 'Essence' },
  { value: 'Diesel', label: 'Diesel' },
  { value: 'Electric', label: 'Électrique' },
  { value: 'Hybrid', label: 'Hybride' },
];

const defaultVehicle: Omit<Vehicle, 'id'> = {
  name: '',
  description: '',
  shortDescription: '',
  price: 0,
  category: 'SUV',
  specifications: {
    engine: '',
    transmission: '',
    fuelType: 'Petrol',
    seatingCapacity: 5,
    horsepower: '',
    topSpeed: '',
    year: new Date().getFullYear(),
  },
  images: [''],
  featured: false,
};

export function VehicleForm({ vehicle, isEditing }: VehicleFormProps) {
  const router = useRouter();
  const { addVehicle, updateVehicle } = useAdminStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Omit<Vehicle, 'id'>>(() =>
    vehicle
      ? {
          name: vehicle.name,
          description: vehicle.description,
          shortDescription: vehicle.shortDescription,
          price: vehicle.price,
          category: vehicle.category,
          specifications: { ...vehicle.specifications },
          images: [...vehicle.images],
          featured: vehicle.featured,
        }
      : defaultVehicle
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Filter out empty image URLs
    const cleanedImages = formData.images.filter((img) => img.trim() !== '');
    const finalData = {
      ...formData,
      images: cleanedImages.length > 0 ? cleanedImages : ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800'],
    };

    if (isEditing && vehicle) {
      updateVehicle(vehicle.id, finalData);
    } else {
      const newVehicle: Vehicle = {
        ...finalData,
        id: Date.now().toString(),
      };
      addVehicle(newVehicle);
    }

    setIsSubmitting(false);
    router.push('/admin/vehicles');
  };

  const addImageField = () => {
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ''],
    }));
  };

  const removeImageField = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const updateImageUrl = (index: number, url: string) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.map((img, i) => (i === index ? url : img)),
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Informations de Base</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Nom du Véhicule</Label>
              <Input
                id="name"
                placeholder="ex: BYD Atto 3"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Catégorie</Label>
              <Select
                value={formData.category}
                onValueChange={(value: Vehicle['category']) =>
                  setFormData((prev) => ({ ...prev, category: value }))
                }
              >
                <SelectTrigger id="category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="shortDescription">Description Courte</Label>
            <Input
              id="shortDescription"
              placeholder="Brève description pour les cartes de véhicules"
              value={formData.shortDescription}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  shortDescription: e.target.value,
                }))
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description Complète</Label>
            <Textarea
              id="description"
              placeholder="Description détaillée du véhicule..."
              rows={4}
              value={formData.description}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, description: e.target.value }))
              }
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="price">Prix (FCFA)</Label>
              <Input
                id="price"
                type="number"
                min="0"
                placeholder="25000"
                value={formData.price || ''}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    price: parseInt(e.target.value) || 0,
                  }))
                }
                required
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <Label htmlFor="featured">Véhicule en Vedette</Label>
                <p className="text-sm text-muted-foreground">
                  Afficher sur la page d&apos;accueil
                </p>
              </div>
              <Switch
                id="featured"
                checked={formData.featured}
                onCheckedChange={(checked) =>
                  setFormData((prev) => ({ ...prev, featured: checked }))
                }
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Specifications */}
      <Card>
        <CardHeader>
          <CardTitle>Caractéristiques</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="engine">Moteur</Label>
              <Input
                id="engine"
                placeholder="ex: 2.0L Turbo"
                value={formData.specifications.engine}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      engine: e.target.value,
                    },
                  }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="transmission">Transmission</Label>
              <Input
                id="transmission"
                placeholder="ex: BVA 8 vitesses"
                value={formData.specifications.transmission}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      transmission: e.target.value,
                    },
                  }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fuelType">Type de Carburant</Label>
              <Select
                value={formData.specifications.fuelType}
                onValueChange={(value) =>
                  setFormData((prev) => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      fuelType: value,
                    },
                  }))
                }
              >
                <SelectTrigger id="fuelType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {fuelTypes.map((fuel) => (
                    <SelectItem key={fuel.value} value={fuel.value}>
                      {fuel.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="seatingCapacity">Nombre de Places</Label>
              <Input
                id="seatingCapacity"
                type="number"
                min="1"
                max="12"
                value={formData.specifications.seatingCapacity}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      seatingCapacity: parseInt(e.target.value) || 5,
                    },
                  }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="horsepower">Puissance</Label>
              <Input
                id="horsepower"
                placeholder="ex: 200 CV"
                value={formData.specifications.horsepower}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      horsepower: e.target.value,
                    },
                  }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="topSpeed">Vitesse Max</Label>
              <Input
                id="topSpeed"
                placeholder="ex: 200 km/h"
                value={formData.specifications.topSpeed}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      topSpeed: e.target.value,
                    },
                  }))
                }
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Année</Label>
              <Input
                id="year"
                type="number"
                min="2000"
                max={new Date().getFullYear() + 1}
                value={formData.specifications.year}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    specifications: {
                      ...prev.specifications,
                      year: parseInt(e.target.value) || new Date().getFullYear(),
                    },
                  }))
                }
                required
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Images */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Images</CardTitle>
          <Button type="button" variant="outline" size="sm" onClick={addImageField}>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter une Image
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {formData.images.map((image, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="h-10 w-10 rounded bg-muted flex items-center justify-center flex-shrink-0">
                <ImageIcon className="h-5 w-5 text-muted-foreground" />
              </div>
              <Input
                placeholder={`URL de l'image ${index + 1}`}
                value={image}
                onChange={(e) => updateImageUrl(index, e.target.value)}
              />
              {formData.images.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => removeImageField(index)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <p className="text-sm text-muted-foreground">
            Ajoutez les URLs des images du véhicule. La première image sera utilisée
            comme miniature principale.
          </p>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isEditing ? 'Mise à jour...' : 'Création...'}
            </>
          ) : isEditing ? (
            'Mettre à Jour le Véhicule'
          ) : (
            'Créer le Véhicule'
          )}
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => router.push('/admin/vehicles')}
        >
          Annuler
        </Button>
      </div>
    </form>
  );
}
