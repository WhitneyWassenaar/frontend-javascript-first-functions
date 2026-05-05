/* Opdracht 0: voorbeeld */
// Schrijf een functie genaamd add, die twee getallen verwacht, die bij elkaar optelt en teruggeeft
// ---- Verwachte uitkomsten:
// add(1, 4) geeft 5
// add(2, 5) geeft 7

function add(a, b) {
  return a + b;
}

const result = add(1, 4);
console.log(result);

/* Opdracht 1 */
// Schrijf een functie genaamd greeter, die een naam verwacht en een groet teruggeeft
// ---- Verwachte uitkomsten:
// greeter("Jan") geeft "Hoi Jan!"
// greeter("Kees") geeft "Hoi Kees!"

// --- Ik gebruik template strings maar ook nog de apostrof. Dat is niet zo netjes.---
// function greeter(name) {
//   return `"Hoi ${name}!"`
// }
// console.log(greeter("Jan"));

function greeter(name) {
  return `Hoi ${name}!`
}
console.log(greeter("Jan"))

/* Opdracht 2 */
// Schrijf een functie genaamd minutesToSeconds, die een hoeveelheid minuten verwacht (als een getal) en teruggeeft hoeveel seconden dat zijn.
// ---- Verwachte uitkomsten:
// minutesToSeconds(1) geeft 60
// minutesToSeconds(3) geeft 180
// minutesToSeconds(23) geeft 1380
function minutesToSeconds(minute) {
  return minute * 60;
}
const minutesToSecondsInAVariable = minutesToSeconds(3); // Als je resultaat in een variabele opslaat dan kan je de variabele nog gebruiken, als je dat niet doet dan roep je meteen het resultaat op vanuit de functie
console.log(minutesToSecondsInAVariable);

/* Opdracht 3 */
// Schrijf een functie genaamd merge, die twee strings verwacht en deze aan elkaar geplakt teruggeeft.
// Let op: je mag hier geen String methoden voor gebruiken zoals concat().
// ---- Verwachte uitkomsten:
// merge("abra", "cadabra") geeft "abracadabra"
// merge("zoet", "sappig") geeft "zoetsappig"

function merge(word1,word2) {
  return word1 + word2;
}
const mergeWords = merge("abra", "cadabra");
console.log(mergeWords);


/* Opdracht  4 */
// Schrijf een functie genaamd calculateDogYears die de hondenleeftijd verwacht en dit omrekent naar mensenjaren (1 tot 7). Op basis daarvan wordt een zinnetje teruggegeven.
// ---- Verwachte uitkomsten:
// calculateDogYears(6) geeft "Jouw hond is 42 jaar oud in mensenjaren."
// calculateDogYears(2) geeft "Jouw hond is 14 jaar oud in mensenjaren."

// function calculateDogYears(dogYears) {
//   return dogYears * 7;
// }
// const calculation = `Jouw hond is ${calculateDogYears(6)} jaar oud in mensenjaren`;
// console.log(calculation);

function calculateDogYears(dogYears) {
  const humanYears = dogYears * 7;
  return `Jouw hond is ${humanYears} jaar oud in mensenjaren`
}
const myDog = calculateDogYears(6);
console.log(myDog);





/* Opdracht 5 */
// Schrijf een functie genaamd wrapper, die twee parameters verwacht: een woord en een karakter
// De functie omwikkelt het woord met het karakter en geeft dit terug
// ---- Verwachte uitkomsten:
// wrapper("bril", "*") geeft "*bril*"
// wrapper("beep", "_") geeft "_beep_"
// wrapper("kaas", "Q") geeft "QkaasQ"

function wrapper(word, char) {
   return`${char}${word}${char}`
}
const wrap = wrapper("bril", "*");
console.log(wrap);



/* Bonus opdracht  */
// Schrijf een functie genaamd createDetailString, die een object met de properties firstName, lastName en profession verwacht en een zin teruggeeft
// ---- Verwachte uitkomsten:
// createDetailString({ firstName: 'Jan', lastName: 'Jansen', profession: 'docent'}) geeft "Het beroep vam Jan Jansen is docent."
// createDetailString({ firstName: 'Kees', lastName: 'Klaasen', profession: 'brandweerman'}) geeft "Het beroep vam Kees Klaasen is brandweerman."
function createDetailString(detailsObject) {
  return `Het beroep van ${detailsObject.firstName} ${detailsObject.lastName} is ${detailsObject.profession}`
}
const detailPerson = {firstName: "Jan",
lastName: "Janssen",
profession: "docent"}

console.log(createDetailString(detailPerson));