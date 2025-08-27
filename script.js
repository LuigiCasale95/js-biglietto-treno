/********Sulla base di queste informazioni dovrà calcolare il prezzo totale del viaggio, secondo queste regole:

il prezzo del biglietto è definito in base ai km (0.21 € al km),
va applicato uno sconto del 20% per i minorenni,
va applicato uno sconto del 40% per gli over 65.,
L'output del prezzo finale va messo fuori in forma umana (con massimo due decimali, per indicare centesimi sul prezzo). Questo richiederà un minimo di ricerca.,

TIP:
per controllare che la vostra logica sui prezzi funzioni correttamente, provate a verificare quanto segue:

100km, 10 anni => prezzo corretto:  €16.80,
100km, 70 anni => prezzo corretto: €12.60,********/


//inserimento dati utente
const kmUtente= parseInt (prompt("inserisci numero dei km da percorrere"))
console.log(kmUtente)
const etaUtente= parseInt (prompt("Inserisci la tua età"))
console.log(etaUtente)

//definire prezzo a km (0.21)
let prezzoAlKm = 0.21
console.log(prezzoAlKm)
const scontoAnziani = 40
const scontoMinori = 20

const prezzoNonScontato = kmUtente * prezzoAlKm

//scontistiche per età
/*Anziani*/
if (etaUtente > 65){
    const risultato = (prezzoNonScontato - ((kmUtente * prezzoAlKm * scontoAnziani) / 100));
    console.log(`Il prezzo del biglietto è ${risultato}`)
}
/*Minorenni*/
else if (etaUtente < 18){
    const risultato = (prezzoNonScontato - ((kmUtente * prezzoAlKm * scontoMinori) / 100));
    console.log(`Il prezzo del biglietto è ${risultato}`)
} 
/* Prezzo pieno */
else {
    const risultato = prezzoNonScontato.toFixed(2);
    console.log(`Il prezzo del biglietto è ${risultato}`)
}
