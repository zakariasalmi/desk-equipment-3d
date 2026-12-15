# 🖥️ Système de Gestion des Postes de Travail avec Images Cliquables

Application React complète pour la gestion des équipements de bureau utilisant des **images réelles** avec zones cliquables, base de données JSON Server, et génération de cartes QR imprimables.

## ✨ Fonctionnalités Principales

### 📸 Images Interactives
- **Poste All-in-One** (poste1.jpg) : Ordinateur tout-en-un
- **Poste Desktop** (poste2.jpg) : PC avec écran et unité centrale séparés
- **Zones cliquables** sur chaque composant :
  - 🖥️ Écran
  - 💾 Unité Centrale (Desktop uniquement)
  - ⌨️ Clavier
  - 🖱️ Souris
  - 🎧 Casque
  - 🪑 Chaise
  - 🗄️ Bureau

### 📝 Formulaires par Composant
- Cliquez sur un composant → Formulaire s'affiche
- Renseignez :
  - Marque
  - Modèle
  - Numéro de série
  - Notes (optionnel)
- Modification/Suppression possible

### 💾 Base de Données
- **JSON Server** pour le stockage persistant
- API REST complète
- Données sauvegardées dans `db.json`

### 🎫 Carte QR Imprimable
- Génération automatique de carte de bureau
- QR Code contenant toutes les informations
- Design professionnel optimisé pour l'impression

## 🚀 Installation et Démarrage

### 1. Installation
```bash
cd desk-equipment-3d
npm install
```

### 2. Préparer les Images
Placez vos images dans le dossier `src/assets/` :
- `poste1.jpg` - Image du poste All-in-One
- `poste2.jpg` - Image du poste Desktop

### 3. Démarrer l'Application

**Option A : Démarrage automatique (serveur + application)**
```bash
npm run dev:all
```

**Option B : Démarrage manuel (2 terminaux)**

Terminal 1 - Serveur JSON :
```bash
npm run server
```

Terminal 2 - Application React :
```bash
npm run dev
```

### 4. Accéder à l'Application
- **Application** : http://localhost:5173
- **API** : http://localhost:3001

## 📋 Guide d'Utilisation

### Étape 1 : Créer un Bureau
1. Cliquez sur **"+ Nouveau Bureau"**
2. Remplissez le formulaire :
   - **ID Agent** : Ex: AGT001
   - **Nom Agent** : Ex: Jean Dupont
   - **Type de Poste** : All-in-One ou Desktop
3. Cliquez sur **"Créer le Bureau"**

### Étape 2 : Renseigner les Équipements
1. Le bureau apparaît avec son image
2. **Cliquez sur une zone** de l'image (écran, clavier, souris, etc.)
3. Un formulaire s'ouvre
4. Renseignez les informations :
   - Marque : Dell, HP, Logitech, etc.
   - Modèle : OptiPlex 7090, MX Master 3S, etc.
   - Numéro de série : SN123456789
   - Notes : État, remarques, etc.
5. Cliquez sur **"Ajouter"**
6. Répétez pour chaque composant

### Étape 3 : Générer la Carte QR
1. Allez dans l'onglet **"Carte QR"**
2. Sélectionnez le bureau dans la liste déroulante
3. La carte s'affiche avec :
   - Informations de l'agent
   - Liste de tous les équipements
   - QR Code scannable
4. Cliquez sur **"🖨️ Imprimer la Carte"**

## 🎯 Zones Cliquables

### Poste All-in-One (poste1.jpg)
Les coordonnées des zones cliquables sont définies en pourcentages :
- **Écran** : Centre haut
- **Clavier** : Centre bas
- **Souris** : Droite du clavier
- **Casque** : Côté droit
- **Chaise** : Bas gauche
- **Bureau** : Surface de travail

### Poste Desktop (poste2.jpg)
- **Écran** : Centre haut
- **Unité Centrale** : Sous le bureau à gauche
- **Clavier** : Centre bas
- **Souris** : Droite du clavier
- **Casque** : Côté droit
- **Chaise** : Bas gauche
- **Bureau** : Surface de travail

## 🔧 Personnalisation des Zones

Pour ajuster les zones cliquables, modifiez le fichier :
`src/components/interactive/InteractiveDeskView.tsx`

```typescript
const hotspots1: HotspotArea[] = [
  { 
    type: 'screen', 
    coords: { x: 30, y: 15, width: 25, height: 35 }, 
    label: 'Écran' 
  },
  // Ajoutez ou modifiez les coordonnées...
];
```

## 📊 Structure de la Base de Données

### Bureaux (desks)
```json
{
  "id": "DESK-1234567890",
  "agentId": "AGT001",
  "agentName": "Jean Dupont",
  "deskType": "all-in-one",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

### Équipements (equipment)
```json
{
  "id": "EQ-1234567890",
  "deskId": "DESK-1234567890",
  "componentType": "screen",
  "brand": "Dell",
  "model": "U2720Q",
  "serialNumber": "SN123456789",
  "notes": "État neuf"
}
```

## 🛠️ Technologies Utilisées

- **React 19** + **TypeScript**
- **Axios** - Requêtes HTTP
- **JSON Server** - Base de données REST
- **React Router DOM** - Navigation
- **QRCode.react** - Génération QR codes
- **Vite** - Build tool

## 📱 Responsive Design

L'application s'adapte à tous les écrans :
- 💻 **Desktop** : Expérience complète avec sidebar
- 📱 **Tablet** : Layout adapté
- 📱 **Mobile** : Interface simplifiée

## 🖨️ Impression

Les cartes sont optimisées pour l'impression :
- Format A4
- Couleurs adaptées
- QR code haute résolution
- Mise en page professionnelle

## 🔒 API Endpoints

Le serveur JSON Server expose les endpoints suivants :

### Bureaux
- `GET /desks` - Liste tous les bureaux
- `GET /desks/:id` - Récupère un bureau
- `POST /desks` - Crée un bureau
- `PATCH /desks/:id` - Modifie un bureau
- `DELETE /desks/:id` - Supprime un bureau

### Équipements
- `GET /equipment` - Liste tous les équipements
- `GET /equipment?deskId=:id` - Équipements d'un bureau
- `POST /equipment` - Crée un équipement
- `PATCH /equipment/:id` - Modifie un équipement
- `DELETE /equipment/:id` - Supprime un équipement

## 🐛 Dépannage

### Le serveur ne démarre pas
```bash
# Vérifier que le port 3001 est libre
netstat -ano | findstr :3001

# Ou démarrer sur un autre port
json-server --watch db.json --port 3002
```

### Les images ne s'affichent pas
1. Vérifiez que les fichiers existent dans `src/assets/`
2. Les noms doivent être exactement : `poste1.jpg` et `poste2.jpg`
3. Vérifiez les imports dans `InteractiveDeskView.tsx`

### Erreur de connexion à l'API
1. Vérifiez que JSON Server tourne sur http://localhost:3001
2. Vérifiez la console du navigateur pour les erreurs CORS

## 📄 Fichiers Principaux

```
desk-equipment-3d/
├── src/
│   ├── assets/
│   │   ├── poste1.jpg          # Image All-in-One
│   │   └── poste2.jpg          # Image Desktop
│   ├── components/
│   │   └── interactive/
│   │       ├── DeskManagement.tsx       # Page principale
│   │       ├── InteractiveDeskView.tsx  # Vue avec zones cliquables
│   │       ├── EquipmentModal.tsx       # Formulaire équipement
│   │       ├── DeskFormModal.tsx        # Formulaire bureau
│   │       └── DeskQRCard.tsx           # Génération carte QR
│   ├── services/
│   │   └── api.ts              # Service API
│   └── App.tsx
├── db.json                      # Base de données
└── package.json
```

## 🎨 Personnalisation

### Modifier les Couleurs
Éditez `src/index.css` :
```css
:root {
  --primary-color: #4a90e2;  /* Couleur principale */
  --success-color: #2ecc71;  /* Couleur succès */
  /* ... */
}
```

### Ajouter des Composants
1. Ajoutez le type dans `src/services/api.ts`
2. Ajoutez la zone dans `InteractiveDeskView.tsx`
3. Ajoutez l'icône dans les fonctions `getComponentIcon`

## 📝 Licence

MIT License - Libre d'utilisation

---

✨ **Prêt à l'emploi !** Lancez `npm run dev:all` et commencez à gérer vos postes de travail !
