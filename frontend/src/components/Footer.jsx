import React from 'react';
import { Separator } from './ui/separator';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* À propos */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold">SneakerStore</h3>
            <p className="text-gray-300 leading-relaxed">
              Votre destination premium pour les meilleures baskets pour homme. 
              Nous offrons une sélection exclusive des marques les plus prestigieuses.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-white transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#products" className="text-gray-300 hover:text-white transition-colors">
                  Produits
                </a>
              </li>
              <li>
                <a href="#brands" className="text-gray-300 hover:text-white transition-colors">
                  Marques
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Marques */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Nos Marques</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-300">Nike</span>
              </li>
              <li>
                <span className="text-gray-300">Adidas</span>
              </li>
              <li>
                <span className="text-gray-300">Puma</span>
              </li>
              <li>
                <span className="text-gray-300">New Balance</span>
              </li>
              <li>
                <span className="text-gray-300">Converse</span>
              </li>
              <li>
                <span className="text-gray-300">Vans</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-300" />
                <span className="text-gray-300 text-sm">
                  123 Rue de la Sneaker<br />
                  75001 Paris, France
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-300" />
                <span className="text-gray-300 text-sm">
                  +33 1 23 45 67 89
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-300" />
                <span className="text-gray-300 text-sm">
                  contact@sneakerstore.fr
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MessageCircle className="h-4 w-4 text-gray-300" />
                <span className="text-gray-300 text-sm">
                  Commandes via WhatsApp
                </span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-700" />

        {/* Informations légales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-semibold mb-3">Informations</h4>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-gray-300">
              <span>• Livraison 2-3 jours</span>
              <span>• Retour gratuit 30 jours</span>
              <span>• Produits authentiques</span>
              <span>• Support client 24/7</span>
              <span>• Paiement sécurisé</span>
              <span>• Satisfaction garantie</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3">Horaires de Contact</h4>
            <div className="text-sm text-gray-300 space-y-1">
              <p>Lundi - Vendredi: 9h00 - 19h00</p>
              <p>Samedi: 9h00 - 18h00</p>
              <p>Dimanche: 10h00 - 17h00</p>
              <p className="text-green-400 font-medium">WhatsApp: Disponible 24/7</p>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-700" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-gray-300">
            © {currentYear} SneakerStore. Tous droits réservés.
          </p>
          <div className="flex space-x-6 text-sm text-gray-300">
            <a href="#" className="hover:text-white transition-colors">
              Conditions d'utilisation
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-white transition-colors">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;