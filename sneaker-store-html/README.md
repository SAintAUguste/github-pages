# 🛍️ SneakerStore - Site de Vente de Baskets

## 📋 Description
Site web e-commerce moderne pour la vente de baskets pour homme, développé en HTML/CSS/JavaScript pur. Le site inclut un catalogue de 10 modèles de baskets, un système de panier fonctionnel et la finalisation des commandes via WhatsApp.

## ✨ Fonctionnalités

### 🏠 Page d'accueil
- Hero section attrayante avec design moderne
- Navigation responsive avec menu mobile
- Points forts (livraison, garantie, support)
- Appels à l'action vers le catalogue

### 🛒 Catalogue produits
- Affichage de 10 modèles de baskets
- Filtres par marque et catégorie
- Tri par nom, prix, marque
- Recherche en temps réel
- Sélection des tailles
- Modal détaillée pour chaque produit

### 🛍️ Système de panier
- Ajout/suppression d'articles
- Gestion des quantités
- Calcul automatique des totaux
- Livraison gratuite dès 100€
- Panier latéral avec animations

### 📱 Commandes WhatsApp
- Génération automatique du message
- Détails complets de la commande
- Redirection vers WhatsApp

### 🎨 Design
- Interface moderne et responsive
- Animations CSS fluides
- Compatibilité mobile/desktop
- Icons Font Awesome
- Typographie Google Fonts (Inter)

## 🚀 Installation

1. **Téléchargez les fichiers**
   ```
   sneaker-store-html/
   ├── index.html
   ├── styles.css
   ├── script.js
   └── README.md
   ```

2. **Ouvrez le site**
   - Ouvrez `index.html` dans votre navigateur
   - Ou utilisez un serveur local (Live Server, etc.)

## ⚙️ Configuration

### Numéro WhatsApp
Dans `script.js` ligne 692, remplacez par votre numéro :
```javascript
const phoneNumber = "33123456789"; // Votre numéro WhatsApp
```

### Ajouter vos produits
Dans `script.js`, modifiez le tableau `products` :
```javascript
const products = [
    {
        id: 11, // ID unique
        name: "Votre Basket",
        price: 149.99,
        image: "url-de-votre-image",
        brand: "Marque",
        category: "Catégorie",
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "Description de votre produit",
        inStock: true
    },
    // ... autres produits
];
```

## 🎨 Personnalisation

### Couleurs
Dans `styles.css`, modifiez les variables CSS :
```css
:root {
    --primary-color: #111827;    /* Couleur principale */
    --accent-color: #3b82f6;     /* Couleur d'accent */
    --success-color: #10b981;    /* Couleur succès */
    /* ... autres couleurs */
}
```

### Logo et nom du site
Dans `index.html`, changez :
```html
<h1>SneakerStore</h1> <!-- Votre nom de site -->
```

### Informations de contact
Dans le footer, mettez à jour :
- Adresse
- Téléphone
- Email
- Réseaux sociaux

## 📱 Responsive Design

Le site est entièrement responsive avec :
- Points de rupture : 640px, 768px, 1024px
- Navigation mobile avec menu hamburger
- Grille de produits adaptative
- Panier latéral responsive

## 🌐 Hébergement

### GitHub Pages (Gratuit)
1. Créez un repo GitHub
2. Uploadez les fichiers
3. Activez GitHub Pages dans Settings

### Netlify (Gratuit)
1. Glissez le dossier sur netlify.com
2. Site automatiquement en ligne

### Serveur traditionnel
1. Uploadez via FTP
2. Aucune configuration serveur nécessaire

## 🔧 Technologies utilisées

- **HTML5** - Structure sémantique
- **CSS3** - Design moderne avec variables CSS
- **JavaScript ES6+** - Logique interactive
- **Font Awesome** - Iconographie
- **Google Fonts** - Typographie (Inter)
- **LocalStorage** - Sauvegarde du panier

## 📊 Structure du code

### HTML (index.html)
- Structure sémantique
- Composants modulaires
- Accessibilité (ARIA)

### CSS (styles.css)
- Variables CSS pour la cohérence
- Flexbox et CSS Grid
- Animations et transitions
- Mobile-first approach

### JavaScript (script.js)
- Gestion des produits
- Système de filtres
- Logique du panier
- Intégration WhatsApp

## 🛠️ Maintenance

### Ajouter un produit
1. Ajoutez l'objet dans `products[]`
2. Utilisez un ID unique
3. Image au format HTTPS recommandé

### Modifier les prix
Changez directement dans le tableau `products`

### Mettre à jour les informations
- Contact : footer dans `index.html`
- WhatsApp : variable `phoneNumber`
- Marques : section footer

## 🚨 Important

- Remplacez le numéro WhatsApp par le vôtre
- Testez les commandes WhatsApp
- Vérifiez la compatibilité mobile
- Optimisez les images pour le web

## 📞 Support

Pour toute question sur l'utilisation ou la personnalisation, n'hésitez pas à demander de l'aide !

---

*Site créé avec ❤️ en HTML/CSS/JavaScript pur*