import React, { useState } from 'react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { addToCart } from '../data/mock';

const ProductCard = ({ product, onViewDetails }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleAddToCart = async () => {
    if (!selectedSize) {
      alert('Veuillez sélectionner une taille');
      return;
    }

    setIsAddingToCart(true);
    
    try {
      addToCart(product, selectedSize);
      
      // Déclencher un événement personnalisé pour mettre à jour le compteur du header
      window.dispatchEvent(new CustomEvent('cartUpdated'));
      
      // Feedback visuel
      const button = event.target;
      const originalText = button.textContent;
      button.textContent = 'Ajouté !';
      button.classList.add('bg-green-600');
      
      setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove('bg-green-600');
        setIsAddingToCart(false);
      }, 1000);
    } catch (error) {
      console.error('Erreur lors de l\'ajout au panier:', error);
      setIsAddingToCart(false);
    }
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white border border-gray-200">
      <CardContent className="p-0">
        {/* Image Container */}
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Overlay avec boutons */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onViewDetails(product)}
                className="bg-white text-gray-900 hover:bg-gray-100"
              >
                <Eye className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setIsLiked(!isLiked)}
                className={`bg-white hover:bg-gray-100 ${isLiked ? 'text-red-500' : 'text-gray-900'}`}
              >
                <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
              </Button>
            </div>
          </div>

          {/* Badge de stock */}
          {product.inStock && (
            <Badge className="absolute top-3 left-3 bg-green-600 text-white">
              En Stock
            </Badge>
          )}
        </div>

        {/* Contenu de la carte */}
        <div className="p-6">
          <div className="space-y-3">
            {/* Marque et catégorie */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">{product.brand}</span>
              <Badge variant="outline" className="text-xs">
                {product.category}
              </Badge>
            </div>

            {/* Nom du produit */}
            <h3 className="text-lg font-bold text-gray-900 leading-tight">
              {product.name}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-600 line-clamp-2">
              {product.description}
            </p>

            {/* Prix */}
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-gray-900">
                {product.price.toFixed(2)} €
              </span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 space-y-4">
        {/* Sélecteur de taille */}
        <div className="w-full">
          <label className="text-sm font-medium text-gray-700 mb-2 block">
            Taille (EU)
          </label>
          <Select value={selectedSize} onValueChange={setSelectedSize}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choisir une taille" />
            </SelectTrigger>
            <SelectContent>
              {product.sizes.map((size) => (
                <SelectItem key={size} value={size.toString()}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Bouton Ajouter au panier */}
        <Button
          onClick={handleAddToCart}
          disabled={!selectedSize || isAddingToCart}
          className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-2 transition-all duration-300 hover:shadow-lg"
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          {isAddingToCart ? 'Ajout...' : 'Ajouter au Panier'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;