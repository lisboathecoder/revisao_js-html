/* 1. Dobrar um número

function dobrar(n) {
    return n * 2;
}

*/
const dobrar = n => n * 2;

console.log(`O dobro é`, dobrar(12))

/* 2. Criar uma saudação

function saudar(nome) {
    return "Olá, " + nome + "!";
}

*/

const saudar = nome => `Olá, ${nome}`;

console.log(saudar("Gustavo"));

/* 3. Somar dois valores

function somar(a, b) {
    return a + b;
}
*/

const somar = (a,b) => a + b;

console.log(somar(`A soma é `, 10,13));

/* 4. Verificar se é par

function ehPar(n) {
    return n % 2 === 0;
}
*/

const ehPar = n => n % 2 === 0;

console.log(ehPar(2));

/* 5. Converter Celsius para Fahrenheit

function converter(celsius) {
    return (celsius * 9/5) + 32;
}

*/

const converter = celsius => (celsius * 9/5) + 32;
console.log(converter(10));

// Parte 2 - eu que faço

const multiDez = n => n * 10;
console.log(multiDez(20));

const idadeEmDias = n => n * 365;
console.log(idadeEmDias(16))

const gritar = string => string.toUpperCase()
console.log(gritar("aaaaa"))

const aplicarDesconto = n => n * 0.05
console.log(aplicarDesconto(100))

const subtrair = (a,b) => a - b;
console.log(subtrair(10,4))