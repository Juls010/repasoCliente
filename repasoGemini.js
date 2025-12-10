//1.contarImpares(arr): Usa un bucle for para contar cuántos números impares hay en el array de entrada. 
// Resultado: "contarImpares([1, 4, 7, 10, 13]) → 3"
function contarImpares(arr) {
    let contador = 0;
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] % 2 !== 0) {
            contador++;
        }
        
    }
    console.log(contador);
}

contarImpares([1, 4, 7, 10, 13]);



//2.multiplicarArray(arr): Usa un bucle while para calcular el producto de todos los números en el array.
// Resultado: "multiplicarArray([2, 3, 4]) → 24"

function multiplicarArray(arr) {
    let suma = 1;
    let i = 0;
    while (i < arr.length) {
        suma = suma * arr[i];
        i++;
    }

    console.log(suma);

}

multiplicarArray([2, 3, 4]);


//3."imprimirInverso(arr): Usa un bucle for para imprimir los elementos de un array en orden inverso, uno por línea." 
// Resultado: "imprimirInverso(['a', 'b', 'c']) → c, b, a"


function imprimirInverso(arr) {
    let copia = [...arr];
    copia.reverse();
    for (let i = 0; i < copia.length; i++) {
        console.log(copia[i]);
    }
}

imprimirInverso(['a', 'b', 'c']);

//4.soloLongitudes(palabras): Usa map para devolver un array con la longitud de cada string, si la longitud es mayor a 3.
// Resultado : soloLongitudes(['sol', 'luna', 'estrella']) -> [4, 8]

function soloLongitudes(palabras) {
    let mayorTres = palabras.filter(palabra => palabra.length > 3);
    let soloLogintud = mayorTres.map(palabra => palabra.length);
    
    console.log(mayorTres);

    console.log(soloLogintud);

}
soloLongitudes(['sol', 'luna', 'estrella']);

// 5.mayoresDeEdad(personas): Usa filter para devolver solo los objetos de personas cuya edad sea $18$ o más. (Objetos: { nombre: 'X', edad: Y })
// Resultado: mayoresDeEdad([{e: 15}, {e: 20}]) -> [{e: 20}]

function mayoresDeEdad(personas) {
    let mayores = personas.filter(persona => persona.e >= 18);
    console.log(mayores);
}
mayoresDeEdad([{e: 15}, {e: 20}])

// 6.encontrarPrimerPar(numeros): Usa find para devolver el primer número par que encuentre en el array.
// Resultado: encontrarPrimerPar([1, 3, 6, 8, 9]) -> 6

function encontrarPrimerPar(numeros) {
    let primerPar = numeros.find(num => num % 2 == 0);
    console.log(primerPar);
}

encontrarPrimerPar([1, 3, 6, 8, 9]);
//7.esFinDeSemana(dia): Usa un switch para determinar si el día dado ('lunes', 'martes', etc.) es 'Sábado' o 'Domingo'. Devuelve true o false.
// Resultado: esFinDeSemana('sábado') -> true


function esFinDeSemana(dia) {
    esFinde = false;
    switch (dia) {
        case "sábado":
            esFinde =  true;
        case "domingo":
            esFinde =  true;
        default:
            esFinde;
    }
    console.log(esFinde);
}
esFinDeSemana('sábado');
// 8.tipoTriangulo(a, b, c): Devuelve 'Equilátero', 'Isósceles' o 'Escaleno' basándote en la igualdad de sus 3 lados.
// Resultado: tipoTriangulo(3, 4, 3) -> 'Isósceles'

function tipoTriangulo(a, b, c) {

}


// 9.evaluarPuntuacion(score): Usa el operador ternario para devolver 'Aprobado' ($\ge 70$) o 'Suspendido' ($\lt 70$).
// Resultado: evaluarPuntuacion(75) -> 'Aprobado'

function evaluarPuntuacion(score) {
    return score>70? "Aprobado":"Suspenso"
} 
console.log(evaluarPuntuacion(75));

//10.proximoMes(fecha): Crea una función que tome un objeto Date, use setMonth() para avanzar al mes siguiente, y lo devuelva.

function proximoMes(fecha) {
    let mes = fecha.getMonth();
    fecha.setMonth(mes + 1);
    return fecha;
}

console.log(proximoMes(new Date('2024-9-15')));

//obtenerDiaSemana(fecha): Crea una función que reciba un objeto Date y devuelva el número del día de la semana (0 es Domingo, 6 es Sábado) usando el método adecuado.

function obtenerDiaSemana(fecha) {
    let dia = fecha.getDay();
    console.log(dia);
}

obtenerDiaSemana(new Date('2025-12-10'));

//ajustarHora(fecha, hora): Crea una función que reciba un objeto Date y un número (hora), y use el método setHours() para establecer la hora del objeto Date a ese valor (manteniendo minutos, segundos, etc.). Devuelve la fecha.

function ajustarHora(fecha, hora) {
    fecha.setHours(hora);
    console.log(fecha);
}


ajustarHora(fecha = new Date(), hora = 18);

//esAnioBisiesto(anio): Crea una función que devuelva true si el año es bisiesto y false si no lo es. (Pista: Un año es bisiesto si es divisible por 400, o es divisible por 4 y no por 100).

function esAnioBisiesto(anio) {
    let esBisiesto = false;
    
    if(anio % 400 == 0) {
        esBisiesto = true;
    }else if(anio % 4 == 0 && anio % 100 !== 0) {
        esBisiesto = false;
    }

    console.log(esBisiesto);

}

esAnioBisiesto(2024);