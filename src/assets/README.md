# Images des Postes de Travail

## 📸 Images Requises

Placez vos images dans ce dossier avec les noms exacts suivants :

### poste1.jpg
- **Type** : Poste All-in-One (tout-en-un)
- **Description** : Photo d'un poste de travail avec ordinateur tout-en-un
- **Exemple** : iMac, Surface Studio, HP All-in-One
- **Résolution recommandée** : 1920x1080 pixels minimum

### poste2.jpg
- **Type** : Poste Desktop (écran + UC)
- **Description** : Photo d'un poste de travail avec écran séparé et unité centrale
- **Exemple** : PC Dell avec écran, tour visible
- **Résolution recommandée** : 1920x1080 pixels minimum

## 🎯 Conseils pour les Photos

1. **Éclairage** : Prenez les photos avec un bon éclairage
2. **Angle** : Vue de face, légèrement en hauteur
3. **Visibilité** : Tous les composants doivent être visibles :
   - Écran
   - Clavier
   - Souris
   - Casque
   - Chaise
   - Bureau

4. **Format** : JPG ou JPEG
5. **Poids** : Idéalement < 2 MB par image

## 🔧 Utilisation des Images Fournies

Si vous avez déjà les images à ces chemins :
- `C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste1.jpg`
- `C:\Users\User\QR_Intranet\desk-equipment-3d\src\assets\poste2.jpg`

L'application fonctionnera automatiquement une fois que vous aurez copié ces fichiers ici.

## 📝 Ajustement des Zones Cliquables

Après avoir ajouté vos images, vous devrez peut-être ajuster les zones cliquables dans :
`src/components/interactive/InteractiveDeskView.tsx`

Les coordonnées sont en pourcentages (x, y, width, height) pour s'adapter à différentes résolutions.
