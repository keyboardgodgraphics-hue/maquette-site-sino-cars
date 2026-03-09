'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { useCartStore } from '@/lib/cart-store';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Accueil', href: '/' },
  { name: 'Véhicules', href: '/vehicles' },
  { name: 'À Propos', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const cartItemCount = useCartStore((state) => state.getItemCount());

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = pathname === '/';
  const showTransparentHeader = isHomePage && !scrolled && !mobileMenuOpen;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        showTransparentHeader
          ? 'bg-transparent'
          : 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border'
      )}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 lg:h-20 items-center justify-between">
          <Link href="/" className="flex-shrink-0">
            <Logo variant={showTransparentHeader ? 'white' : 'default'} />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors relative group',
                  showTransparentHeader
                    ? 'text-white/90 hover:text-white'
                    : 'text-muted-foreground hover:text-foreground',
                  pathname === item.href &&
                    (showTransparentHeader ? 'text-white' : 'text-foreground')
                )}
              >
                {item.name}
                <span
                  className={cn(
                    'absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300',
                    pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                  )}
                />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative">
              <Button
                variant={showTransparentHeader ? 'ghost' : 'outline'}
                size="icon"
                className={cn(
                  showTransparentHeader &&
                    'text-white hover:bg-white/10 hover:text-white border-white/30'
                )}
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="sr-only">Panier</span>
              </Button>
              {mounted && cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs font-medium flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>

            <Link href="/admin" className="hidden lg:block">
              <Button
                variant={showTransparentHeader ? 'outline' : 'default'}
                className={cn(
                  showTransparentHeader &&
                    'border-white/30 text-white hover:bg-white hover:text-primary'
                )}
              >
                Espace Admin
              </Button>
            </Link>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                'lg:hidden',
                showTransparentHeader && 'text-white hover:bg-white/10'
              )}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
              <span className="sr-only">Menu</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'text-base font-medium transition-colors py-2',
                    pathname === item.href
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="pt-4 border-t border-border"
              >
                <Button className="w-full">Espace Admin</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
