# 🚀 Guide de Démarrage Rapide

## Installation et Lancement

### 1. Installer les dépendances
```bash
cd desk-equipment-3d
npm install
```

### 2. Lancer l'application en mode développement
```bash
npm run dev
```

L'application sera accessible à l'adresse : **http://localhost:5173**

## 📝 Première Utilisation

### Option A : Charger les Données d'Exemple (Recommandé pour débuter)

1. Ouvrez l'application dans votre navigateur
2. Allez dans l'onglet **"Administration"**
3. Cliquez sur le bouton **"📦 Charger Données Exemple"**
4. 3 agents avec leurs équipements seront automatiquement créés :
   - **Jean Dupont** (All-in-One Apple)
   - **Marie Martin** (PC Dell)
   - **Pierre Durand** (Surface Studio)
5. Explorez maintenant les autres fonctionnalités !

### Option B : Créer Manuellement vos Agents

1. Dans l'onglet **"Administration"**, cliquez sur **"+ Ajouter un Agent"**
2. Remplissez le formulaire :
   - **ID Agent** : Ex: AGT001
   - **Nom de l'Agent** : Ex: Jean Dupont
3. Une fois l'agent créé, cliquez sur **"+ Ajouter"** dans sa carte pour ajouter des équipements
4. Pour chaque équipement :
   - Choisissez le **type** (ordinateur, clavier, souris, etc.)
   - Indiquez la **marque** (Dell, Logitech, HP, etc.)
   - Renseignez la **référence** (numéro de modèle)

## 🎯 Navigation dans l'Application

### 1. Vue 3D 👁️
- **Visualisez** le poste de travail en 3D
- **Sélectionnez** un agent dans la liste déroulante
- **Cliquez** sur un équipement pour voir ses détails
- **Interagissez** :
  - Rotation : Cliquer-glisser (bouton gauche)
  - Zoom : Molette de la souris
  - Déplacement : Clic droit + glisser

### 2. Administration 🛠️
- **Gérez** les agents et leurs équipements
- **Ajoutez/Modifiez/Supprimez** des agents
- **Assignez** des équipements à chaque agent
- **Visualisez** rapidement tous les équipements d'un agent

### 3. Carte de Bureau 🎫
- **Générez** une carte de bureau professionnelle
- **Imprimez** la carte avec le QR code
- **Scannez** le QR code pour accéder aux informations

## 💡 Conseils d'Utilisation

### Conventions de Nommage

- **ID Agent** : Utilisez un format cohérent (ex: AGT001, AGT002, etc.)
- **Références** : Utilisez le numéro de modèle exact (ex: MX-MASTER-3S, OPTIPLEX-7090)

### Types d'Ordinateurs

Vous pouvez choisir entre deux types :
- **All-in-One** (🖥️) : Ordinateur tout-en-un (ex: iMac, Surface Studio)
- **PC de Bureau** (💻) : Écran séparé + Unité centrale (ex: Dell OptiPlex)

### Limitation

Un agent ne peut avoir qu'un seul équipement de chaque type. Par exemple :
- ✅ 1 ordinateur + 1 clavier + 1 souris + 1 casque + 1 chaise
- ❌ 2 claviers pour le même agent

## 🔧 Compilation pour Production

```bash
# Compiler l'application
npm run build

# Prévisualiser la version compilée
npm run preview
```

Les fichiers compilés seront dans le dossier `dist/`

## 🆘 Problèmes Courants

### L'application ne démarre pas
```bash
# Nettoyer et réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Erreurs de compilation
```bash
# Vérifier la version de Node.js (minimum 18)
node --version

# Si nécessaire, mettre à jour Node.js
```

### Les modèles 3D ne s'affichent pas
- Vérifiez que WebGL est activé dans votre navigateur
- Testez avec un navigateur moderne (Chrome, Firefox, Edge)

## 📖 Ressources

- **Documentation complète** : Voir README.md
- **Code source** : Explorez le dossier `src/`
- **Composants 3D** : `src/components/3d/`
- **Gestion d'état** : `src/store/equipmentStore.ts`

## 🎓 Prochaines Étapes

1. ✅ Charger les données d'exemple
2. ✅ Explorer la visualisation 3D
3. ✅ Générer une carte de bureau
4. ✅ Créer vos propres agents
5. ✅ Personnaliser les styles CSS
6. ✅ Ajouter une API backend (optionnel)

---

**Bon démarrage ! 🚀**

Pour toute question, consultez le fichier README.md ou explorez le code source.
