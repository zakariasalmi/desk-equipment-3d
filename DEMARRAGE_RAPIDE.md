# 🚀 Démarrage Rapide

## Étape 1 : Ajouter vos Images ⚠️ IMPORTANT

**Copiez vos images dans le dossier `src/assets/`**

Vous avez déjà les images ici :
- `C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste1.jpg`
- `C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste2.jpg`

Si les images ne sont pas présentes, l'application affichera des placeholders.

## Étape 2 : Lancer l'Application

### Option Simple (1 commande)
```bash
npm run dev:all
```

Cette commande lance automatiquement :
- Le serveur de base de données (port 3001)
- L'application React (port 5173)

### Option Manuelle (2 terminaux)

**Terminal 1 - Base de données :**
```bash
npm run server
```

**Terminal 2 - Application :**
```bash
npm run dev
```

## Étape 3 : Accéder à l'Application

Ouvrez votre navigateur :
- **Application** : http://localhost:5173
- **Base de données** : http://localhost:3001

## 📝 Utilisation Rapide

### 1. Créer votre Premier Bureau

1. Cliquez sur **"+ Nouveau Bureau"**
2. Remplissez :
   - **ID Agent** : AGT001
   - **Nom** : Jean Dupont  
   - **Type** : All-in-One ou Desktop
3. Cliquez **"Créer le Bureau"**

### 2. Ajouter les Équipements

1. Votre bureau s'affiche avec son image
2. **Cliquez directement sur un composant** dans l'image :
   - 🖥️ Écran
   - ⌨️ Clavier
   - 🖱️ Souris
   - 🎧 Casque
   - 🪑 Chaise
   - 🗄️ Bureau
   - 💾 Unité Centrale (Desktop seulement)
3. Remplissez le formulaire :
   - Marque : Dell, HP, Logitech...
   - Modèle : OptiPlex 7090, MX Master...
   - Numéro de série : SN123456
   - Notes : (optionnel)
4. Cliquez **"Ajouter"**
5. Répétez pour chaque composant

### 3. Générer la Carte QR

1. Allez dans **"Carte QR"** (menu du haut)
2. Sélectionnez votre bureau
3. La carte s'affiche avec toutes les infos
4. Cliquez **"🖨️ Imprimer la Carte"**

## ✅ Vérification

Tout fonctionne si vous voyez :
- ✅ L'image du bureau s'affiche
- ✅ Les zones cliquables s'illuminent au survol
- ✅ Les formulaires s'ouvrent au clic
- ✅ Les données sont sauvegardées
- ✅ La carte QR se génère

## 🐛 Problèmes Courants

### L'application ne démarre pas
```bash
# Réinstaller les dépendances
npm install
npm run dev:all
```

### L'image ne s'affiche pas
- Vérifiez que les fichiers `poste1.jpg` et `poste2.jpg` existent dans `src/assets/`
- L'application fonctionnera avec des placeholders si les images sont absentes

### Erreur "Cannot connect to server"
- Vérifiez que JSON Server tourne (Terminal 1)
- L'URL doit être http://localhost:3001

### Port déjà utilisé
```bash
# Changer le port de l'API
json-server --watch db.json --port 3002

# Puis modifier src/services/api.ts :
const API_URL = 'http://localhost:3002';
```

## 🎯 Structure

```
desk-equipment-3d/
├── src/
│   ├── assets/
│   │   ├── poste1.jpg          ← Ajoutez vos images ici
│   │   └── poste2.jpg          ←
│   ├── components/
│   │   └── interactive/        ← Composants principaux
│   └── services/
│       └── api.ts              ← Configuration API
├── db.json                     ← Base de données
└── package.json
```

## 📞 Support

Pour plus de détails, consultez :
- **README_NOUVEAU.md** - Documentation complète
- **src/assets/README.md** - Guide des images

---

**Prêt !** Lance `npm run dev:all` et commence à gérer tes postes ! 🚀
