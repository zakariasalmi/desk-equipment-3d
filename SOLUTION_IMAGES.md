# ✅ Solution : Ajouter les Images

## 🎯 Problème Actuel

L'application affiche "Image non disponible" car les images `poste1.jpg` et `poste2.jpg` n'existent pas encore dans le dossier `src/assets/`.

## 🔧 Solution Rapide

### Étape 1 : Obtenez vos Photos

Vous avez **3 options** :

#### Option A : Utiliser vos Photos Existantes
Si vous avez déjà des photos de postes de travail quelque part sur votre ordinateur.

#### Option B : Prendre de Nouvelles Photos
1. Prenez des photos de vrais postes de travail dans votre bureau
2. Photo 1 : Un poste All-in-One (iMac, Surface Studio, etc.)
3. Photo 2 : Un poste Desktop (PC avec écran et tour séparés)

#### Option C : Utiliser des Images de Démonstration
Téléchargez des images d'exemple sur Internet (assurez-vous d'avoir les droits).

### Étape 2 : Préparez les Images

1. **Renommez** vos images :
   - Première image → `poste1.jpg` (All-in-One)
   - Deuxième image → `poste2.jpg` (Desktop)

2. **Vérifiez** :
   - Format : JPG
   - Taille : < 2 MB par image
   - Résolution : 1920x1080 minimum recommandé

### Étape 3 : Copiez les Images

**Chemin de destination :**
```
C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\
```

**Méthode 1 - Explorateur Windows :**
1. Ouvrez l'Explorateur de fichiers
2. Naviguez vers : `C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\`
3. Copiez-collez vos images renommées dans ce dossier

**Méthode 2 - PowerShell :**
```powershell
# Si vos images sont ailleurs, remplacez les chemins
Copy-Item "C:\chemin\vers\votre\image1.jpg" "C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste1.jpg"
Copy-Item "C:\chemin\vers\votre\image2.jpg" "C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste2.jpg"
```

### Étape 4 : Vérifiez l'Installation

Dans PowerShell :
```powershell
Test-Path "C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste1.jpg"
Test-Path "C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste2.jpg"
```

Les deux doivent retourner `True`

### Étape 5 : Redémarrez l'Application

1. **Arrêtez** l'application en cours (Ctrl+C dans le terminal)
2. **Relancez** :
   ```bash
   npm run dev:all
   ```
3. **Rafraîchissez** la page dans le navigateur (F5 ou Ctrl+R)

## ✨ Résultat Attendu

Après avoir ajouté les images :
- ✅ Les vraies photos s'affichent à la place des placeholders
- ✅ Les zones cliquables apparaissent sur les images
- ✅ Au survol, les zones s'illuminent
- ✅ Au clic, le formulaire s'ouvre

## 🎨 L'Application Fonctionne DÉJÀ Sans Images !

**Bonne nouvelle** : Même sans images, l'application est **100% fonctionnelle** :

### Ce qui marche actuellement :
- ✅ Créer des bureaux
- ✅ Cliquer sur les boutons de composants (dans le placeholder)
- ✅ Remplir les formulaires
- ✅ Sauvegarder dans la base de données
- ✅ Générer les cartes QR
- ✅ Imprimer les cartes

### Ce qui manque seulement :
- ❌ L'affichage visuel des images réelles
- ❌ Les zones cliquables directement sur les photos

## 🔄 Ajuster les Zones Cliquables (Optionnel)

Une fois vos images ajoutées, si les zones cliquables ne correspondent pas exactement :

1. Ouvrez : `src/components/interactive/InteractiveDeskView.tsx`
2. Trouvez `hotspots1` (All-in-One) et `hotspots2` (Desktop)
3. Ajustez les coordonnées en pourcentages :

```typescript
const hotspots1: HotspotArea[] = [
  { 
    type: 'screen', 
    coords: { 
      x: 30,      // Position horizontale (% de gauche)
      y: 15,      // Position verticale (% du haut)
      width: 25,  // Largeur de la zone (%)
      height: 35  // Hauteur de la zone (%)
    }, 
    label: 'Écran' 
  },
  // ... autres zones
];
```

## 📞 Besoin d'Aide ?

### Problème : Je ne trouve pas le dossier assets
**Solution** : Créez-le s'il n'existe pas :
```powershell
New-Item -Path "C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets" -ItemType Directory -Force
```

### Problème : L'image s'affiche mais elle est déformée
**Solution** : Vérifiez la résolution et le ratio de votre image (16:9 recommandé)

### Problème : Les zones ne correspondent pas
**Solution** : Ajustez les coordonnées dans le fichier TypeScript (voir section ci-dessus)

---

## 🎉 Prochaines Étapes

1. ✅ **Ajoutez vos images** (5 minutes)
2. ✅ **Redémarrez l'app**
3. ✅ **Profitez des zones cliquables sur vos vraies photos !**

L'application est prête. Il ne manque que vos images ! 🚀
