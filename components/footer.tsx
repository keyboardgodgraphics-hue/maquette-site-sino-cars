'use client';

import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Logo } from '@/components/logo';
import { TikTok } from '@/components/icons/tiktok';
import { targetCountries } from '@/lib/data';

const footerNavigation = {
  company: [
    { name: 'À Propos', href: '/about' },
    { name: 'Nos Services', href: '/about#services' },
    { name: 'Comment ça marche', href: '/about#process' },
    { name: 'Contact', href: '/contact' },
  ],
  vehicles: [
    { name: 'Tous les Véhicules', href: '/vehicles' },
    { name: 'SUV', href: '/vehicles?category=SUV' },
    { name: 'Berlines', href: '/vehicles?category=Sedan' },
    { name: 'Pickups', href: '/vehicles?category=Pickup' },
    { name: 'Luxe', href: '/vehicles?category=Luxury' },
  ],
  support: [
    { name: 'FAQ', href: '/contact#faq' },
    { name: 'Infos Livraison', href: '/about#shipping' },
    { name: 'Conditions Générales', href: '#' },
    { name: 'Politique de Confidentialité', href: '#' },
  ],
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/share/1CWM2rGLSx/?mibextid=wwXIfr' },
  { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/sino_cars_china?igsh=MWpudThpbHozeTZq' },
  { name: 'TikTok', icon: TikTok, href: 'https://www.tiktok.com/@sinocars86?is_from_webapp=1&sender_device=pc' },
];

export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Logo variant="white" size="lg" />
            <p className="mt-4 text-sm text-sidebar-foreground/70 max-w-md leading-relaxed">
              SINO CARS est votre partenaire de confiance pour l&apos;importation de
              véhicules premium de Chine vers l&apos;Afrique. Nous offrons qualité,
              fiabilité et un service exceptionnel à nos clients sur tout le continent.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="h-10 w-10 rounded-full bg-sidebar-accent flex items-center justify-center text-sidebar-foreground/80 hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <item.icon className="h-5 w-5" />
                  <span className="sr-only">{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Entreprise
            </h3>
            <ul className="space-y-3">
              {footerNavigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Vehicles Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Véhicules
            </h3>
            <ul className="space-y-3">
              {footerNavigation.vehicles.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">
              Nous Contacter
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-sm text-sidebar-foreground/70">
                  <p>+86 132 6504 4918</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-sidebar-foreground/70">
                  contact@sinocars.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-sidebar-foreground/70">
                  Guangzhou, Chine &<br />
                  Abidjan, Côte d&apos;Ivoire
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Delivery Countries */}
        <div className="mt-12 pt-8 border-t border-sidebar-border">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span className="text-sm text-sidebar-foreground/60">
              Nous livrons au :
            </span>
            {targetCountries.map((country) => (
              <span
                key={country.name}
                className="flex items-center gap-2 text-sm text-sidebar-foreground/80"
              >
                <span className="text-lg">{country.flag}</span>
                {country.name}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-sidebar-border text-center">
          <p className="text-sm text-sidebar-foreground/60">
            &copy; {new Date().getFullYear()} SINO CARS. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
