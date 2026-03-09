'use client';

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { VehicleCard } from '@/components/vehicle-card';
import { vehicles } from '@/lib/data';
import { cn } from '@/lib/utils';

const categories = [
  { value: 'All', label: 'Tous' },
  { value: 'SUV', label: 'SUV' },
  { value: 'Sedan', label: 'Berline' },
  { value: 'Pickup', label: 'Pickup' },
  { value: 'Luxury', label: 'Luxe' },
] as const;

type CategoryValue = (typeof categories)[number]['value'];

export default function VehiclesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryValue>('All');
  const [showFilters, setShowFilters] = useState(false);

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const matchesSearch =
        vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        vehicle.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === 'All' || vehicle.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen pt-20 lg:pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-12 lg:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Catalogue de Véhicules
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Explorez notre collection complète de véhicules chinois premium.
              Trouvez le SUV, la Berline, le Pickup ou la voiture de Luxe parfaite pour vos besoins.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="sticky top-16 lg:top-20 z-40 bg-background/95 backdrop-blur-md border-b border-border py-4">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Rechercher des véhicules..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Mobile Filter Toggle */}
            <Button
              variant="outline"
              className="lg:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filtres
              {selectedCategory !== 'All' && (
                <span className="ml-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  1
                </span>
              )}
            </Button>

            {/* Category Filters - Desktop */}
            <div className="hidden lg:flex items-center gap-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.value)}
                  className={cn(
                    'transition-all duration-200',
                    selectedCategory === category.value
                      ? ''
                      : 'hover:bg-primary/10 hover:text-primary hover:border-primary/30'
                  )}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Category Filters - Mobile */}
          {showFilters && (
            <div className="lg:hidden mt-4 flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setSelectedCategory(category.value);
                    setShowFilters(false);
                  }}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="py-8 lg:py-12">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              Affichage de{' '}
              <span className="font-medium text-foreground">
                {filteredVehicles.length}
              </span>{' '}
              véhicule{filteredVehicles.length !== 1 ? 's' : ''}
              {selectedCategory !== 'All' && (
                <span>
                  {' '}
                  dans{' '}
                  <span className="font-medium text-foreground">
                    {categories.find(c => c.value === selectedCategory)?.label}
                  </span>
                </span>
              )}
            </p>
            {(searchQuery || selectedCategory !== 'All') && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="text-muted-foreground hover:text-foreground"
              >
                Effacer les filtres
                <X className="ml-1 h-3 w-3" />
              </Button>
            )}
          </div>

          {/* Vehicle Grid */}
          {filteredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">
                Aucun véhicule trouvé
              </h3>
              <p className="text-muted-foreground mb-6">
                Essayez de modifier vos critères de recherche ou de filtre.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
              >
                Effacer tous les filtres
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
