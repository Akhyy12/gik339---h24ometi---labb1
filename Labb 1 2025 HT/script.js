




/* 
************************************     UPPGIFT 2    ***************************************

*/

var namn = "Ömer";
let ålder = "20";
const stad = "Borlänge";

console.log("Utanför block:");
console.log(namn);
console.log(ålder);
console.log(stad);



{

var familj = "Svensson";
let föräldrar = "Mamma & Pappa";
const syskon = "Lillebror";

console.log("Inuti block:");
console.log(familj);
console.log(föräldrar);
console.log(syskon);

}

console.log("Efter block");
console.log(namn);
console.log(ålder);
console.log(stad);


/* UPPGIFT 2 REFLEKTION

1. var är inte begränsad till blocket, den kan användas både i blocket och utanför. 
Däremot fungerar let och const endast i blocket där de skapades. 
Om let och const skapas i blocket så kan det inte läcka ut förutom var. 


2. Ifall console.log ligger innan blocket kan det endast visa variablerna som finns innan. 
Om console.log ligger inuti blocket så kan man endast se de variablerna som finns innuti blocket. 
Om det ligger efter blocket kan man se allt som ligger utanför blocket, inklusive var som ligger i blocket
 
*/ 



/* 
************************************     UPPGIFT 3    ***************************************

*/

console.log("'3' == 3:", '3' == 3);
console.log("'3' === 3:", '3' === 3);

console.log("NaN === NaN:", NaN === NaN);

console.log("null == undefined:", null == undefined);
console.log("null === undefined:", null === undefined);


let svar = undefined ? "Truthy" : "Falsy";
console.log(svar);


/* UPPGIFT 3 REFLEKTION

1.

== jämför endast värden och bryr sig inte om vilken typ det är. 
Så med == kan det bli true även om det har olika typ.
t.ex. '3' === 3 blir false, '3' == 3 är true.

2. När ett uttryck står själv så avgör JavaScript om värdet är truthy eller falsy. 
Koden körs sedan baserat på det. 

3. NaN står för "Not a Number", vilket betyder att något inte är ett giltigt tal. 
undefined betyder att en variabel finns men inte har fått något värde. 
null är ett medvetet tomt värde som man sätter själv.

*/




/* 
************************************     UPPGIFT 4    ***************************************

*/

let name = "Ömer";

function greet(name) {
    return "Hej " + name;

}

console.log(greet("Ömer"));

console.log(name);

/*
UPPGIFT 4 REFLEKTION

1. En funktionsdeklaration kan användas innan eller efter den skrivits. 
Funktionsuttryck och arrowfunktion kan bara användas efter att de skapats. 
Funktionsdeklaration passar här för att man vill kunna anropa funktionen var som helst. 

2. Funktionsdeklaration kan anropas innan eller efter att den finns i koden, 
men funktionsuttryck och arrowfunktioner måste anropas efter att de definierats. 

3. Parameterna name i funktionen är lokal och ändrar bara värdet bara inne i funktionen. 
Den globala variabeln name utanför påverkas inte. Därför blir 
console.log(greet("Ömer")) ändras om parametern ändras 
men console.log(name) visar alltid den globala variabeln. 

4. Parameter är namnet i funktionen name, argument är värdet man skickar in "Ömer" 
och variabel är en plats som sparar värden let name = "Ömer";

*/ 