import React, { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Trash2, Plus, Minus, ShoppingBag, MessageCircle, ArrowRight } from 'lucide-react';
import { getCart, removeFromCart, updateCartQuantity, clearCart } from '../data/mock';

const Cart = ({ isOpen, onClose, children }) => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const updateCartItems = () => {
      setCartItems(getCart());
    };

    updateCartItems();
    
    // Écouter les changements du panier
    window.addEventListener('cartUpdated', updateCartItems);
    
    return () => {
      window.removeEventListener('cartUpdated', updateCartItems);
    };
  }, [isOpen]);

  const handleRemoveItem = (itemId) => {
    const updatedCart = removeFromCart(itemId);
    setCartItems(updatedCart);
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

  const handleUpdateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    
    const updatedCart = updateCartQuantity(itemId, newQuantity);
    setCartItems(updatedCart);
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

  const handleClearCart = () => {
    if (window.confirm('Êtes-vous sûr de vouloir vider le panier ?')) {
      clearCart();
      setCartItems([]);
      window.dispatchEvent(new CustomEvent('cartUpdated'));
    }
  };

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleWhatsAppOrder = () => {
    if (cartItems.length === 0) {
      alert('Votre panier est vide');
      return;
    }

    // Créer le message WhatsApp
    let message = "🛍️ *Nouvelle Commande SneakerStore*\n\n";
    message += "*Détails de la commande:*\n";
    
    cartItems.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   - Marque: ${item.brand}\n`;
      message += `   - Taille: EU ${item.size}\n`;
      message += `   - Quantité: ${item.quantity}\n`;
      message += `   - Prix: ${item.price.toFixed(2)}€\n\n`;
    });
    
    message += `💰 *Total: ${total.toFixed(2)}€*\n\n`;
    message += "Merci de confirmer cette commande et me donner les détails de livraison.";
    
    // Encoder le message pour l'URL
    const encodedMessage = encodeURIComponent(message);
    
    // Remplacez ce numéro par votre numéro WhatsApp
    const phoneNumber = "33123456789"; // Format international sans le +
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader className="space-y-4">
          <SheetTitle className="flex items-center gap-2 text-xl">
            <ShoppingBag className="h-5 w-5" />
            Mon Panier
            {itemCount > 0 && (
              <Badge className="bg-gray-900 text-white">
                {itemCount}
              </Badge>
            )}
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {cartItems.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center space-y-4">
                <ShoppingBag className="h-16 w-16 text-gray-300 mx-auto" />
                <div className="space-y-2">
                  <h3 className="text-lg font-medium text-gray-900">
                    Votre panier est vide
                  </h3>
                  <p className="text-gray-600">
                    Ajoutez des articles pour commencer vos achats
                  </p>
                </div>
                <Button onClick={onClose} variant="outline">
                  Continuer les achats
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* En-tête avec bouton vider */}
              <div className="flex items-center justify-between py-4">
                <span className="text-sm text-gray-600">
                  {itemCount} article{itemCount !== 1 ? 's' : ''}
                </span>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleClearCart}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  Vider le panier
                </Button>
              </div>

              {/* Liste des articles */}
              <div className="flex-1 overflow-y-auto space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-900 truncate">
                        {item.name}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {item.brand} • Taille EU {item.size}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-gray-900">
                          {item.price.toFixed(2)}€
                        </span>
                        
                        {/* Contrôles de quantité */}
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                            className="h-8 w-8 p-0"
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center font-medium">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            className="h-8 w-8 p-0"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveItem(item.id)}
                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Résumé et commande */}
              <div className="space-y-4 pt-4 border-t">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Sous-total</span>
                    <span>{total.toFixed(2)}€</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Livraison</span>
                    <span className="text-green-600">
                      {total >= 100 ? 'Gratuite' : '9.90€'}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{total >= 100 ? total.toFixed(2) : (total + 9.90).toFixed(2)}€</span>
                  </div>
                </div>

                {total < 100 && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-sm text-blue-800">
                      Ajoutez {(100 - total).toFixed(2)}€ pour la livraison gratuite
                    </p>
                  </div>
                )}

                <Button
                  onClick={handleWhatsAppOrder}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3"
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Commander via WhatsApp
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>

                <p className="text-xs text-gray-600 text-center">
                  Vous serez redirigé vers WhatsApp pour finaliser votre commande
                </p>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Cart;