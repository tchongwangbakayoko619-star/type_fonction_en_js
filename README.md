Voici un README complet et pédagogique pour ce projet d'apprentissage des fonctions en JavaScript :

---

# 📚 Apprentissage des Fonctions en JavaScript

> Un projet structuré pour comprendre les concepts fondamentaux des fonctions JavaScript, des bases aux callbacks en passant par la récursion.

## 🎯 Objectifs Pédagogiques

Ce projet est conçu pour vous faire progresser étape par étape dans la compréhension des fonctions JavaScript :

- ✅ Comprendre la **déclaration et l'appel** de fonctions
- ✅ Maîtriser les **paramètres par défaut**
- ✅ Différencier les **portées** (globale vs locale)
- ✅ Utiliser les **expressions de fonction** et les **fonctions fléchées**
- ✅ Comprendre le concept de **callback** (fonction de rappel)
- ✅ Découvrir la **récursivité**
- ✅ Utiliser les méthodes natives comme **`reduce()`**

---

## 📝 Structure du Projet

Le projet est organisé en **10 exercices progressifs** :

### 🔰 Exercices 1-3 : Les Bases

| Exercice | Concept | Code |
|----------|---------|------|
| **Exercice 1** | Fonction simple | `addition(a, b)` |
| **Exercice 2** | Paramètres par défaut | `saluer(prenom = "Inconnu")` |
| **Exercice 3** | Portée des variables | `variableGlobale` vs `variableLocale` |

### ⚡ Exercices 4-5 : Différentes Syntaxes

| Exercice | Concept | Code |
|----------|---------|------|
| **Exercice 4** | Expression de fonction | `const carre = function(nombre) {...}` |
| **Exercice 5** | Fonction fléchée | `const carreFleche = (nombre) => nombre * nombre` |

### 🔧 Exercices 6-7 : Callbacks (Fonctions de Rappel)

| Exercice | Concept | Code |
|----------|---------|------|
| **Exercice 6** | Fonction utilitaire | `calculerAireRectangle()` + `demanderEtAfficherAire()` |
| **Exercice 7** | Introduction aux callbacks | `calcul(a, b, callback)` |

### 🚀 Exercices 8-9 : Concepts Avancés

| Exercice | Concept | Code |
|----------|---------|------|
| **Exercice 8** | Récursivité | `factorielle(n)` |
| **Exercice 9** | Composition de fonctions | `appliquerDeuxFois(fonction, valeur)` |

### 🎯 Exercice 10 : Méthodes Natives

| Exercice | Concept | Code |
|----------|---------|------|
| **Exercice 10** | `reduce()` vs boucle `for` | `sommeTableau()` vs `sommeTableauReduce()` |

---

## 🚀 Installation et Exécution

### Prérequis
- Node.js (pour exécuter en ligne de commande)
- Un navigateur moderne (pour exécuter dans la console)

### Exécution avec Node.js

```bash
# 1. Sauvegardez le code dans un fichier
# Par exemple : fonctions.js

# 2. Exécutez le fichier
node fonctions.js
```

### Exécution dans le Navigateur

1. Ouvrez la **Console Développeur** (F12)
2. Copiez-collez le code
3. Appuyez sur Entrée pour voir les résultats

### Exemple de Sortie Attendue

```bash
Exercice 1 : 8
Exercice 2 : Bonjour, Marie !
Exercice 2 : Bonjour, Inconnu !
Exercice 3 (intérieur) - globale : Je suis globale
Exercice 3 (intérieur) - locale  : Je suis locale
Exercice 3 (extérieur) - globale : Je suis globale
Exercice 4 : 36
Exercice 5 : 36
Exercice 6 : L'aire du rectangle est 20
Exercice 7 (addition)      : 7
Exercice 7 (multiplication): 12
Exercice 8 : 120
Exercice 9 : 25
Exercice 9 : 16
Exercice 10 (boucle) : 15
Exercice 10 (reduce) : 15
```

---

## 📖 Explications Détaillées par Exercice

### Exercice 1 : Fonction Simple
```javascript
function addition(a, b) {
  return a + b;
}
```
**À retenir :** Une fonction prend des paramètres, effectue un calcul et retourne un résultat.

---

### Exercice 2 : Paramètres par Défaut
```javascript
function saluer(prenom = "Inconnu") {
  return `Bonjour, ${prenom} !`;
}
```
**À retenir :** Les paramètres par défaut permettent d'éviter les erreurs si un argument est manquant.

---

### Exercice 3 : Portée des Variables
```javascript
let variableGlobale = "Je suis globale";

function testerPortee() {
  let variableLocale = "Je suis locale";
  console.log(variableGlobale); // ✅ Accessible
  console.log(variableLocale);   // ✅ Accessible
}

console.log(variableGlobale); // ✅ Accessible
console.log(variableLocale);   // ❌ Erreur (hors de portée)
```
**À retenir :** 
- Une variable **globale** est accessible partout
- Une variable **locale** n'est accessible qu'à l'intérieur de la fonction où elle est définie

---

### Exercices 4-5 : Différentes Syntaxes

**Expression de fonction :**
```javascript
const carre = function(nombre) {
  return nombre * nombre;
};
```

**Fonction fléchée :**
```javascript
const carreFleche = (nombre) => nombre * nombre;
```

**À retenir :** 
- Les deux syntaxes font la même chose
- Les fonctions fléchées sont plus concises (souvent préférées en moderne)

---

### Exercice 6 : Fonction Utilitaire
```javascript
function calculerAireRectangle(longueur, largeur) {
  return longueur * largeur;
}

function demanderEtAfficherAire(longueur, largeur) {
  const aire = calculerAireRectangle(longueur, largeur);
  console.log(`L'aire du rectangle est ${aire}`);
}
```
**À retenir :** Une fonction peut en appeler une autre pour déléguer une tâche spécifique.

---

### Exercice 7 : Callbacks (Fonctions de Rappel) ⭐
```javascript
function calcul(a, b, callback) {
  return callback(a, b);
}

const additionner = (a, b) => a + b;
const multiplier = (a, b) => a * b;

calcul(4, 3, additionner); // 7
calcul(4, 3, multiplier);   // 12
```
**À retenir :** 
- Une **callback** est une fonction passée en argument à une autre fonction
- La fonction principale délègue le "comment" à la callback
- C'est un concept fondamental en JavaScript !

---

### Exercice 8 : Récursivité
```javascript
function factorielle(n) {
  if (n <= 1) return 1;
  return n * factorielle(n - 1);
}
```
**À retenir :** 
- Une fonction **récursive** s'appelle elle-même
- Il faut toujours un **cas de base** (ici `n <= 1`) pour éviter une boucle infinie
- 5! = 5 × 4 × 3 × 2 × 1 = 120

---

### Exercice 9 : Composition de Fonctions
```javascript
function appliquerDeuxFois(fonction, valeur) {
  return fonction(fonction(valeur));
}

// ajouterDix(5) → 15 → ajouterDix(15) → 25
```
**À retenir :** La callback est appliquée **deux fois** successivement sur le résultat.

---

### Exercice 10 : `reduce()` vs Boucle `for` ⭐
```javascript
// Version boucle
function sommeTableau(tableau) {
  let somme = 0;
  for (let i = 0; i < tableau.length; i++) {
    somme += tableau[i];
  }
  return somme;
}

// Version reduce (avec callback)
function sommeTableauReduce(tableau) {
  return tableau.reduce((acc, val) => acc + val, 0);
}
```
**À retenir :** 
- Les deux versions font la même chose (sommer un tableau)
- `reduce()` est plus **déclaratif** et **concis**
- La callback de `reduce()` est exécutée sur chaque élément

---

## 🧠 Concepts Clés à Retenir

### 1. Les Callbacks (Fonctions de Rappel)
```javascript
// Définition : Une fonction passée en argument à une autre fonction
function maitre(callback) {
  callback(); // La maitre appelle la callback
}

maitre(() => console.log("Je suis une callback"));
```

### 2. Récursivité vs Itération

| Aspect | Récursivité | Itération (boucle) |
|--------|-------------|-------------------|
| **Définition** | S'appelle elle-même | Utilise une boucle |
| **Cas d'usage** | Problèmes fractals, arbres | Parcours simples |
| **Avantage** | Code élégant | Plus performant |
| **Inconvénient** | Risque de dépassement de pile | Code plus long |

### 3. Callback vs Fonction Normale

```javascript
// Fonction normale (appelée directement)
const resultat = addition(3, 5);

// Callback (passée à une autre fonction)
const resultat = calcul(3, 5, addition);
//                    ↑ La callback est passée en paramètre
```

---

## 🔍 Pour Aller Plus Loin

### Exercices Supplémentaires

1. **Créer `map()` manuellement**
```javascript
function monMap(tableau, callback) {
  const resultat = [];
  for (let i = 0; i < tableau.length; i++) {
    resultat.push(callback(tableau[i]));
  }
  return resultat;
}
```

2. **Créer `filter()` manuellement**
```javascript
function monFilter(tableau, callback) {
  const resultat = [];
  for (let i = 0; i < tableau.length; i++) {
    if (callback(tableau[i])) {
      resultat.push(tableau[i]);
    }
  }
  return resultat;
}
```

3. **Callback asynchrone (setTimeout)**
```javascript
function attendreEtExecuter(callback, delai) {
  setTimeout(callback, delai);
}

attendreEtExecuter(() => console.log("Après 2s"), 2000);
```

---

## 📚 Ressources Complémentaires

- [MDN - Fonctions](https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide/Functions)
- [MDN - Fonctions fléchées](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [MDN - Array.reduce()](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)
- [MDN - Récursivité](https://developer.mozilla.org/fr/docs/Glossary/Recursion)
- [JavaScript.info - Callbacks](https://javascript.info/callbacks)

---

## 🤝 Contribution

Ce projet est conçu à des fins pédagogiques. N'hésitez pas à :
- Modifier les valeurs pour voir les changements
- Ajouter vos propres fonctions
- Créer des variantes pour mieux comprendre

---

## 📄 Licence

Ce projet est libre d'utilisation et de modification à des fins éducatives.

---

**Bon apprentissage du JavaScript !** 🚀💻