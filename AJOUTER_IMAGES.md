# 📸 Comment Ajouter vos Images

## Option 1 : Copie Manuelle (Simple)

1. **Prenez ou récupérez vos photos** de postes de travail
2. **Renommez-les** :
   - Photo du poste All-in-One → `poste1.jpg`
   - Photo du poste Desktop → `poste2.jpg`
3. **Copiez-les** dans le dossier :
   ```
   C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\
   ```

## Option 2 : Avec PowerShell (Si vous avez déjà les images ailleurs)

Si vos images sont déjà sur votre ordinateur, utilisez PowerShell :

```powershell
# Remplacez les chemins par l'emplacement réel de vos images
Copy-Item "C:\chemin\vers\votre\image1.jpg" "C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste1.jpg"
Copy-Item "C:\chemin\vers\votre\image2.jpg" "C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste2.jpg"
```

## 📋 Spécifications des Images

### poste1.jpg - Poste All-in-One
- **Exemple** : iMac, Surface Studio, HP All-in-One
- **Vue** : De face, légèrement en hauteur
- **Composants visibles** : Écran intégré, clavier, souris, casque, chaise
- **Format** : JPG
- **Résolution** : 1920x1080 minimum
- **Taille** : < 2 MB recommandé

### poste2.jpg - Poste Desktop  
- **Exemple** : PC Dell/HP avec écran séparé et tour
- **Vue** : De face, légèrement en hauteur
- **Composants visibles** : Écran, unité centrale, clavier, souris, casque, chaise
- **Format** : JPG
- **Résolution** : 1920x1080 minimum
- **Taille** : < 2 MB recommandé

## ✅ Vérification

Après avoir ajouté les images, vérifiez qu'elles existent :

```powershell
# Dans PowerShell
Test-Path "C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste1.jpg"
Test-Path "C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste2.jpg"
```

Les deux commandes doivent retourner `True`

## 🔄 Redémarrage

Après avoir ajouté les images :

1. **Arrêtez** l'application (Ctrl+C dans le terminal)
2. **Relancez** : `npm run dev:all`
3. **Rafraîchissez** la page dans le navigateur (F5)

## 🎯 Images de Démonstration

Si vous n'avez pas d'images pour le moment, vous pouvez :

1. **Utiliser l'application** avec les placeholders (fonctionnalité complète)
2. **Prendre des photos** de vrais postes de travail
3. **Télécharger** des images d'exemple sur Internet :
   - Cherchez "office desk setup" sur Google Images
   - Cherchez "computer workstation" 
   - Assurez-vous d'avoir les droits d'utilisation

## 📸 Conseils pour Prendre les Photos

1. **Éclairage** : Lumière naturelle ou éclairage de bureau
2. **Angle** : À hauteur des yeux, légèrement en hauteur
3. **Distance** : Environ 2 mètres pour capturer tout le poste
4. **Cadrage** : Le bureau doit occuper 80% de la photo
5. **Netteté** : Évitez le flou, utilisez le mode stable

## 🔧 Problèmes Courants

### L'image s'affiche floue
- Utilisez une résolution plus élevée (1920x1080 minimum)

### L'image est trop lourde
- Compressez-la avec un outil en ligne (TinyJPG, Squoosh)
- Visez < 2 MB par image

### Les zones cliquables ne correspondent pas
- Ajustez les coordonnées dans `src/components/interactive/InteractiveDeskView.tsx`
- Les coordonnées sont en pourcentages (faciles à modifier)

---

**Une fois les images ajoutées, l'application affichera les vraies photos au lieu des placeholders ! 🎉**
