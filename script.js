// chiedere all'utente il numero di km che cuole percorrere
const distance = parseInt(prompt("Quanti km devi percorrere?"))
console.log(distance)
// chiedere all'utente l'età
const age = parseInt(prompt("Quanti anni hai?"))
console.log(age)

// calcolare il prezzo base del biglietto (0.21€/Km)
const kmPrice = 0.21
const ticketPriceStandard = distance * kmPrice

// applicare sconto 20% se età =< 18 anni
// applicare sconto 40% se età => 65 anni

if (age <= 18) {
 const ticketPriceFinal = (ticketPriceStandard * 0.8)
 console.log(`il costo del tuo biglietto è ${ticketPriceFinal.toFixed(2)}€`) 
} else if (age >= 65){
  const ticketPriceFinal = (ticketPriceStandard * 0.6)
  console.log(`il costo del tuo biglietto è ${ticketPriceFinal.toFixed(2)}€`) 
} else {
  console.log(`il costo del tuo biglietto è ${ticketPriceStandard.toFixed(2)}€`) 
 
}

// stampare output con solo 2 decimali


// test 100km, 10 anni => 16,80€
// test 100km, 70 anni => 12,60€