import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Star, Truck, Shield, HeadphonesIcon } from 'lucide-react';

const Hero = () => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  };

  return (
    <section id="home" className="bg-gradient-to-br from-gray-50 to-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contenu texte */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-gray-600 text-sm">+1000 clients satisfaits</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Les Meilleures
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 block">
                  Baskets pour Homme
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Découvrez notre collection exclusive de baskets haut de gamme. 
                Style, confort et performance réunis dans chaque paire.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={scrollToProducts}
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 text-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Voir la Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-3 text-lg font-semibold transition-all duration-300"
              >
                Nos Marques
              </Button>
            </div>

            {/* Points forts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="bg-gray-100 p-2 rounded-lg">
                  <Truck className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Livraison Rapide</p>
                  <p className="text-sm text-gray-600">2-3 jours ouvrés</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-gray-100 p-2 rounded-lg">
                  <Shield className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Garantie Qualité</p>
                  <p className="text-sm text-gray-600">Produits authentiques</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="bg-gray-100 p-2 rounded-lg">
                  <HeadphonesIcon className="h-5 w-5 text-gray-700" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Support 24/7</p>
                  <p className="text-sm text-gray-600">Service client</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-gray-200 to-gray-100 rounded-3xl p-8 lg:p-12 shadow-xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1608667508764-33cf0726b13a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwxfHxtZW4lMjBzbmVha2Vyc3xlbnwwfHx8fDE3NTQzMjExMjN8MA&ixlib=rb-4.1.0&q=85"
                    alt="Nike Air Max"
                    className="w-full h-32 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1618990724322-cc54cd3358e5?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwzfHxtZW4lMjBzbmVha2Vyc3xlbnwwfHx8fDE3NTQzMjExMjN8MA&ixlib=rb-4.1.0&q=85"
                    alt="Adidas"
                    className="w-full h-32 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  />
                </div>
                <div className="space-y-4 mt-8">
                  <img
                    src="https://images.unsplash.com/photo-1608666634759-4376010f863d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzl8MHwxfHNlYXJjaHwyfHxtZW4lMjBzbmVha2Vyc3xlbnwwfHx8fDE3NTQzMjExMjN8MA&ixlib=rb-4.1.0&q=85"
                    alt="Jordan"
                    className="w-full h-32 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1489647767089-3944a3baa54e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxiYXNrZXRiYWxsJTIwc2hvZXN8ZW58MHx8fHwxNzU0MzIxMTI5fDA&ixlib=rb-4.1.0&q=85"
                    alt="Basketball"
                    className="w-full h-32 object-cover rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                  />
                </div>
              </div>
              
              {/* Badge flottant */}
              <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                -20%
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;