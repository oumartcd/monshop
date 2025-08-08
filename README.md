# Monshop - Plateforme E-Commerce

![Capture d'écran](public/images/screenshot.png)

## Fonctionnalités clés
- 🛒 Interface client avec panier
- 🛠️ Dashboard admin
- 💳 Paiements Stripe/PayPal
- 📦 Gestion des produits

## Installation
```bash
git clone https://github.com/oumartcd/monshop.git
cd monshop
npm install
cp .env.example .env  # Puis éditez .env
npm start
```

## Configuration
`.env` requis :
```ini
PORT=3000
MONGODB_URI=votre_url_mongodb
STRIPE_KEY=votre_clé_stripe
```
