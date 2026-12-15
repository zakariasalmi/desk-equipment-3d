# 📊 Structure des Données - Version Finale

## 🏢 Bureau (Desk)

### Champs
- **Numéro de Bureau** (obligatoire) - Ex: B001, 101, A-25
- **Nom de l'Agent** (obligatoire) - Ex: Jean Dupont
- **Type de Poste** (obligatoire) - All-in-One ou Desktop

### Exemple JSON
```json
{
  "id": "DESK-1234567890",
  "deskNumber": "B001",
  "agentName": "Jean Dupont",
  "deskType": "all-in-one",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

## 🖥️ Équipements par Type

### 1. **PC / Écran** (screen)
- ✅ Marque (obligatoire)
- ✅ Référence (obligatoire)
- ✅ ID numérique (obligatoire) - 1, 2, 3...
- ⭕ Notes (optionnel)

**Exemple:**
```
Marque: Dell
Référence: U2720Q
ID: 1
```

---

### 2. **Souris** (mouse)
- ✅ Marque (obligatoire)
- ✅ ID numérique (obligatoire) - 1, 2, 3...
- ⭕ Notes (optionnel)

**Exemple:**
```
Marque: Logitech
ID: 2
```

---

### 3. **Clavier** (keyboard)
- ✅ Marque (obligatoire)
- ✅ Référence (obligatoire)
- ✅ ID numérique (obligatoire) - 1, 2, 3...
- ⭕ Notes (optionnel)

**Exemple:**
```
Marque: Logitech
Référence: MX Keys
ID: 3
```

---

### 4. **Casque** (headset)
- ✅ Marque (obligatoire)
- ✅ ID numérique (obligatoire) - 1, 2, 3...
- ⭕ Notes (optionnel)

**Exemple:**
```
Marque: Sony
ID: 1
```

---

### 5. **Chaise** (chair)
- ✅ ID numérique (obligatoire UNIQUEMENT) - 1, 2, 3...
- ⭕ Notes (optionnel)

**Exemple:**
```
ID: 5
```

---

### 6. **Unité Centrale** (unit)
*Visible uniquement pour les postes Desktop*

- ✅ Marque (obligatoire)
- ✅ Référence (obligatoire)
- ✅ ID numérique (obligatoire) - 1, 2, 3...
- ⭕ Notes (optionnel)

**Exemple:**
```
Marque: HP
Référence: EliteDesk 800
ID: 2
```

---

### 7. **Bureau** (desk)
- ✅ Marque (obligatoire)
- ✅ Référence (obligatoire)
- ✅ ID numérique (obligatoire) - 1, 2, 3...
- ⭕ Notes (optionnel)

**Exemple:**
```
Marque: Ikea
Référence: Bekant
ID: 10
```

---

## 📋 Tableau Récapitulatif

| Composant | Marque | Référence | ID | Notes |
|-----------|---------|-----------|-----|--------|
| **Écran** | ✅ | ✅ | ✅ | ⭕ |
| **Souris** | ✅ | ❌ | ✅ | ⭕ |
| **Clavier** | ✅ | ✅ | ✅ | ⭕ |
| **Casque** | ✅ | ❌ | ✅ | ⭕ |
| **Chaise** | ❌ | ❌ | ✅ | ⭕ |
| **UC** | ✅ | ✅ | ✅ | ⭕ |
| **Bureau** | ✅ | ✅ | ✅ | ⭕ |

---

## 💾 Exemple Complet dans la Base de Données

### Bureau
```json
{
  "id": "DESK-1702890123456",
  "deskNumber": "B101",
  "agentName": "Marie Martin",
  "deskType": "desktop",
  "createdAt": "2024-12-11T10:30:00.000Z"
}
```

### Équipements associés
```json
[
  {
    "id": "EQ-1702890123457",
    "deskId": "DESK-1702890123456",
    "componentType": "screen",
    "brand": "Dell",
    "ref": "U2720Q",
    "equipmentId": "1",
    "notes": ""
  },
  {
    "id": "EQ-1702890123458",
    "deskId": "DESK-1702890123456",
    "componentType": "unit",
    "brand": "HP",
    "ref": "EliteDesk 800",
    "equipmentId": "2",
    "notes": ""
  },
  {
    "id": "EQ-1702890123459",
    "deskId": "DESK-1702890123456",
    "componentType": "keyboard",
    "brand": "Logitech",
    "ref": "MX Keys",
    "equipmentId": "3",
    "notes": ""
  },
  {
    "id": "EQ-1702890123460",
    "deskId": "DESK-1702890123456",
    "componentType": "mouse",
    "brand": "Logitech",
    "equipmentId": "2",
    "notes": ""
  },
  {
    "id": "EQ-1702890123461",
    "deskId": "DESK-1702890123456",
    "componentType": "headset",
    "brand": "Sony",
    "equipmentId": "1",
    "notes": ""
  },
  {
    "id": "EQ-1702890123462",
    "deskId": "DESK-1702890123456",
    "componentType": "chair",
    "equipmentId": "5",
    "notes": "Chaise ergonomique"
  },
  {
    "id": "EQ-1702890123463",
    "deskId": "DESK-1702890123456",
    "componentType": "desk",
    "brand": "Ikea",
    "ref": "Bekant",
    "equipmentId": "10",
    "notes": ""
  }
]
```

---

## 🎯 Points Importants

### Le Numéro de Bureau
- C'est le **même numéro** pour tous les équipements d'un même poste
- Il est affiché automatiquement dans l'interface
- Il apparaît sur la carte QR

### Les ID Numériques
- Utilisez des chiffres simples : 1, 2, 3, etc.
- Chaque type d'équipement peut avoir son propre système de numérotation
- Exemple : Souris #1, Souris #2, Clavier #1, Clavier #2, etc.

### Notes Optionnelles
- Disponible pour TOUS les types d'équipements
- Utile pour : état, remarques, spécifications particulières

---

## 🔄 Workflow de Saisie

1. **Créer le bureau**
   - Numéro : B101
   - Agent : Marie Martin
   - Type : Desktop

2. **Cliquer sur l'écran dans l'image**
   - Formulaire s'ouvre avec champs : Marque, Référence, ID

3. **Cliquer sur la souris**
   - Formulaire s'ouvre avec champs : Marque, ID (pas de référence)

4. **Cliquer sur la chaise**
   - Formulaire s'ouvre avec champ : ID uniquement

5. **Générer la carte QR**
   - Toutes les données sont incluses dans le QR code

---

**Cette structure est maintenant implémentée dans l'application ! 🎉**
