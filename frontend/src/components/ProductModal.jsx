import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ShoppingCart, X, Star, Shield, Truck, RotateCcw } from 'lucide-react';
import { addToCart } from '../data/mock';

const ProductModal = ({ product, isOpen, onClose }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);

  if (!product) return null;

  const handleAddToCart = async () => {
    if (!selectedSize) {
      alert('Veuillez sélectionner une taille');
      return;
    }

    setIsAddingToCart(true);
    
    try {
      addToCart(product, selectedSize, quantity);
      window.dispatchEvent(new CustomEvent('cartUpdated'));
      
      // Feedback visuel
      alert(`${product.name} ajouté au panier !`);
      onClose();
    } catch (error) {
      console.error('Erreur lors de l\'ajout au panier:', error);
    } finally {
      setIsAddingToCart(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        {/* Bouton fermer personnalisé */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative bg-gray-50">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 lg:h-full object-cover"
            />
            {product.inStock && (
              <Badge className="absolute top-4 left-4 bg-green-600 text-white">
                En Stock
              </Badge>
            )}
          </div>

          {/* Détails */}
          <div className="p-8 space-y-6">
            <DialogHeader>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="text-sm">
                    {product.brand}
                  </Badge>
                  <Badge className="bg-blue-100 text-blue-800">
                    {product.category}
                  </Badge>
                </div>
                <DialogTitle className="text-3xl font-bold text-gray-900">
                  {product.name}
                </DialogTitle>
              </div>
            </DialogHeader>

            {/* Prix */}
            <div className="space-y-2">
              <span className="text-3xl font-bold text-gray-900">
                {product.price.toFixed(2)} €
              </span>
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="text-sm text-gray-600">(4.8/5 - 124 avis)</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900">Description</h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Sélection taille et quantité */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Taille (EU) *
                </label>
                <Select value={selectedSize} onValueChange={setSelectedSize}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choisir une taille" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.sizes.map((size) => (
                      <SelectItem key={size} value={size.toString()}>
                        EU {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantité
                </label>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    -
                  </Button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>
            </div>

            {/* Bouton d'achat */}
            <div className="space-y-3">
              <Button
                onClick={handleAddToCart}
                disabled={!selectedSize || isAddingToCart}
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 text-lg transition-all duration-300 hover:shadow-lg"
                size="lg"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                {isAddingToCart ? 'Ajout...' : `Ajouter au Panier - ${(product.price * quantity).toFixed(2)} €`}
              </Button>
            </div>

            {/* Avantages */}
            <div className="space-y-3 pt-4 border-t">
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Truck className="h-4 w-4 text-green-600" />
                <span>Livraison gratuite dès 100€</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <RotateCcw className="h-4 w-4 text-blue-600" />
                <span>Retour gratuit sous 30 jours</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <Shield className="h-4 w-4 text-purple-600" />
                <span>Produit authentique garanti</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProductModal;