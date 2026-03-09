'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Car, DollarSign, Tag, TrendingUp, Plus, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAdminStore } from '@/lib/admin-store';

const categoryLabels: Record<string, string> = {
  SUV: 'SUV',
  Sedan: 'Berline',
  Pickup: 'Pickup',
  Luxury: 'Luxe',
};

export default function AdminDashboardPage() {
  const [mounted, setMounted] = useState(false);
  const vehicles = useAdminStore((state) => state.vehicles);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-8 w-48 bg-muted rounded" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-muted rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  const totalVehicles = vehicles.length;
  const totalValue = vehicles.reduce((sum, v) => sum + v.price, 0);
  const categories = [...new Set(vehicles.map((v) => v.category))];
  const featuredCount = vehicles.filter((v) => v.featured).length;

  const stats = [
    {
      title: 'Total Véhicules',
      value: totalVehicles,
      icon: Car,
      description: 'Dans le catalogue',
      color: 'text-blue-600 bg-blue-100',
    },
    {
      title: 'Valeur Totale',
      value: `${totalValue.toLocaleString('fr-FR')} Fcfa`,
      icon: DollarSign,
      description: 'Valeur du stock',
      color: 'text-green-600 bg-green-100',
    },
    {
      title: 'Catégories',
      value: categories.length,
      icon: Tag,
      description: 'Types de véhicules',
      color: 'text-purple-600 bg-purple-100',
    },
    {
      title: 'En Vedette',
      value: featuredCount,
      icon: TrendingUp,
      description: 'Véhicules mis en avant',
      color: 'text-orange-600 bg-orange-100',
    },
  ];

  const categoryBreakdown = categories.map((category) => ({
    name: category,
    label: categoryLabels[category] || category,
    count: vehicles.filter((v) => v.category === category).length,
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Tableau de Bord</h1>
          <p className="text-muted-foreground">
            Bienvenue ! Voici un aperçu de votre inventaire de véhicules.
          </p>
        </div>
        <Link href="/admin/vehicles/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un Véhicule
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Category Breakdown & Recent Vehicles */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Category Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Répartition par Catégorie</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryBreakdown.map((category) => (
                <div key={category.name} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-foreground">
                        {category.label}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {category.count} véhicule{category.count > 1 ? 's' : ''}
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{
                          width: `${(category.count / totalVehicles) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Vehicles */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Véhicules Récents</CardTitle>
            <Link href="/admin/vehicles">
              <Button variant="ghost" size="sm">
                Voir Tous
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {vehicles.slice(0, 5).map((vehicle) => (
                <div
                  key={vehicle.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-medium text-foreground">{vehicle.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {categoryLabels[vehicle.category] || vehicle.category} • {vehicle.specifications.year}
                    </p>
                  </div>
                  <p className="font-semibold text-primary">
                    {vehicle.price.toLocaleString('fr-FR')} Fcfa
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions Rapides</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/admin/vehicles/new">
              <Button variant="outline" className="w-full justify-start h-auto py-4">
                <Plus className="mr-3 h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Ajouter un Véhicule</p>
                  <p className="text-xs text-muted-foreground">
                    Ajouter un nouveau véhicule au catalogue
                  </p>
                </div>
              </Button>
            </Link>
            <Link href="/admin/vehicles">
              <Button variant="outline" className="w-full justify-start h-auto py-4">
                <Car className="mr-3 h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Gérer les Véhicules</p>
                  <p className="text-xs text-muted-foreground">
                    Modifier ou supprimer des véhicules
                  </p>
                </div>
              </Button>
            </Link>
            <Link href="/vehicles">
              <Button variant="outline" className="w-full justify-start h-auto py-4">
                <Tag className="mr-3 h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Voir le Catalogue</p>
                  <p className="text-xs text-muted-foreground">
                    Voir la liste publique des véhicules
                  </p>
                </div>
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="w-full justify-start h-auto py-4">
                <TrendingUp className="mr-3 h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="font-medium">Visiter le Site</p>
                  <p className="text-xs text-muted-foreground">
                    Voir le site public
                  </p>
                </div>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
