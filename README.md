# 🖥️ Desk Equipment Manager 3D

Application React interactive pour la gestion des équipements de bureau avec visualisation 3D et génération de cartes de bureau avec QR codes.

## ✨ Fonctionnalités

- **Visualisation 3D Interactive** : Visualisez les postes de travail en 3D avec tous les équipements (ordinateur, clavier, souris, casque, chaise)
- **Gestion Administrative** : Interface complète pour gérer les agents et leurs équipements
- **Cartes de Bureau Imprimables** : Génération automatique de cartes avec QR code contenant toutes les informations de l'agent
- **Support de 2 Types d'Ordinateurs** :
  - All-in-One (tout-en-un)
  - PC de Bureau (écran + unité centrale)

## 🚀 Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Compiler pour la production
npm run build

# Prévisualiser la version de production
npm run preview
```

## 📦 Technologies Utilisées

- **React 19** - Framework UI
- **TypeScript** - Typage statique
- **Three.js & React Three Fiber** - Rendu 3D
- **React Three Drei** - Helpers pour Three.js
- **Zustand** - Gestion d'état
- **React Router DOM** - Routing
- **QRCode.react** - Génération de QR codes
- **Vite** - Build tool

## 🎮 Utilisation

### 1. Vue 3D (Visualisation)

- Sélectionnez un agent dans la liste déroulante
- Cliquez sur un équipement pour voir ses détails
- Utilisez la souris pour :
  - **Rotation** : Clic gauche + glisser
  - **Zoom** : Molette de la souris
  - **Déplacement** : Clic droit + glisser

### 2. Administration

- **Ajouter un Agent** : Cliquez sur "+ Ajouter un Agent"
  - Remplissez l'ID et le nom de l'agent
- **Ajouter un Équipement** : Depuis la carte d'un agent, cliquez sur "+ Ajouter"
  - Sélectionnez le type d'équipement
  - Renseignez la marque et la référence
- **Modifier/Supprimer** : Utilisez les boutons sur chaque carte

### 3. Carte de Bureau

- Sélectionnez un agent
- La carte affiche :
  - Les informations de l'agent
  - La liste complète des équipements avec marque et référence
  - Un QR code scannable contenant toutes les données
- Cliquez sur "🖨️ Imprimer la Carte" pour l'imprimer

## 📋 Types d'Équipements Supportés

- 🖥️ **Ordinateur All-in-One** : Ordinateur tout-en-un
- 💻 **PC de Bureau** : Écran + Unité Centrale
- ⌨️ **Clavier**
- 🖱️ **Souris**
- 🎧 **Casque**
- 🪑 **Chaise**

## 🔄 Flux de Travail

1. **Créer un Agent** : Ajoutez un nouvel agent avec son ID et son nom
2. **Assigner des Équipements** : Ajoutez tous les équipements du poste de travail
3. **Visualiser en 3D** : Consultez la représentation 3D du bureau
4. **Générer la Carte** : Imprimez la carte de bureau avec QR code

## 💾 Stockage des Données

Les données sont stockées dans le state global Zustand. Pour une utilisation en production, vous pouvez facilement ajouter :
- LocalStorage pour la persistance locale
- Backend API pour le stockage centralisé
- Base de données pour la gestion multi-utilisateurs

## 🎨 Personnalisation

Les styles peuvent être personnalisés via les fichiers CSS dans :
- `src/index.css` : Variables CSS globales et styles de base
- Composants individuels : Chaque composant a son propre fichier CSS

## 📱 Responsive Design

L'application est entièrement responsive et s'adapte aux différentes tailles d'écran :
- Desktop : Expérience complète avec panneau latéral
- Tablet : Mise en page adaptée
- Mobile : Navigation simplifiée et cartes empilées

## 🖨️ Impression

Les cartes de bureau sont optimisées pour l'impression avec :
- Mise en page adaptée pour A4
- Couleurs adaptées à l'impression
- QR code haute résolution (niveau de correction H)

## 📄 Licence

MIT License - Libre d'utilisation

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

---

Développé avec ❤️ pour faciliter la gestion des équipements de bureau
