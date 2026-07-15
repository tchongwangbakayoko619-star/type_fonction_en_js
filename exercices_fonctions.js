
function addition(a, b) {
  return a + b;
}
console.log("Exercice 1 :", addition(3, 5)); // 8



function saluer(prenom = "Inconnu") {
  return `Bonjour, ${prenom} !`;
}
console.log("Exercice 2 :", saluer("Marie")); // Bonjour, Marie !
console.log("Exercice 2 :", saluer());        // Bonjour, Inconnu !


let variableGlobale = "Je suis globale";

function testerPortee() {
  let variableLocale = "Je suis locale";
  console.log("Exercice 3 (intérieur) - globale :", variableGlobale);
  console.log("Exercice 3 (intérieur) - locale  :", variableLocale);
}

testerPortee();
console.log("Exercice 3 (extérieur) - globale :", variableGlobale);



const carre = function (nombre) {
  return nombre * nombre;
};
console.log("Exercice 4 :", carre(6)); 



const carreFleche = (nombre) => nombre * nombre;
console.log("Exercice 5 :", carreFleche(6)); // 36



function calculerAireRectangle(longueur, largeur) {
  return longueur * largeur;
}

function demanderEtAfficherAire(longueur, largeur) {
 
  const aire = calculerAireRectangle(longueur, largeur);
  console.log(`Exercice 6 : L'aire du rectangle est ${aire}`);
  return aire;
}

demanderEtAfficherAire(4, 5); 



function calcul(a, b, callback) {
  return callback(a, b);
}

const additionner = (a, b) => a + b;
const multiplier = (a, b) => a * b;

console.log("Exercice 7 (addition)      :", calcul(4, 3, additionner)); 
console.log("Exercice 7 (multiplication):", calcul(4, 3, multiplier));  


function factorielle(n) {
  if (n <= 1) {
    return 1;
  }
  return n * factorielle(n - 1);
}
console.log("Exercice 8 :", factorielle(5)); 



function appliquerDeuxFois(fonction, valeur) {
  return fonction(fonction(valeur));
}

const ajouterDix = (x) => x + 10;
console.log("Exercice 9 :", appliquerDeuxFois(ajouterDix, 5)); 
console.log("Exercice 9 :", appliquerDeuxFois(carreFleche, 2)); 



// Version 1 : avec une boucle
function sommeTableau(tableau) {
  let somme = 0;
  for (let i = 0; i < tableau.length; i++) {
    somme += tableau[i];
  }
  return somme;
}

// Version 2 : avec reduce
function sommeTableauReduce(tableau) {
  return tableau.reduce((accumulateur, valeurActuelle) => accumulateur + valeurActuelle, 0);
}

const nombres = [1, 2, 3, 4, 5];
console.log("Exercice 10 (boucle) :", sommeTableau(nombres));       
console.log("Exercice 10 (reduce) :", sommeTableauReduce(nombres)); 
