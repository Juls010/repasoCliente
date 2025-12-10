// Ejercicio 1. Crea una función (analizarArray) que reciba un array de números y devuelva un objeto con {media, max, min}
// Valores de prueba: [4, 8, 15, 16, 23, 42]
// Salida: { media: 18, max: 42, min: 4}

function analizarArray(arr) {
    let suma = 0;
    
    let maxArr = arr[0];
    let minArr = arr[0];
    
    for(let i = 0; i < arr.length; i++) {
        suma = suma + arr[i];
        
        if(arr[i] > maxArr ) {
            maxArr = arr[i]
        }

        if(arr[i] < minArr) {
            minArr = arr[i]
        }
        
    }
    
    let mediaArr = suma / arr.length;
    const valores = {
        media : mediaArr,
        max : maxArr,
        min : minArr,
    };

    console.log(valores);
}

let prueba = [2, 4, 5, 6, 7];
analizarArray([4, 8, 15, 16, 23, 42]);

// prueba de como hacerlo con método
let max = Math.max(...prueba);
let min = Math.min(...prueba);
console.log(max, min)

// Ejercicio 2. Escribe una función (contarVocales) que reciba una string y cuente las vocales.
// Valores de prueba: "JavaScript es divertido"
// Salida: 8

function contarVocales(palabra) {
    let contadorVocal = 0;
    let cadena = palabra.split("");
    
    for (let i = 0; i < cadena.length; i++) {
        if(cadena[i] == "a" || cadena[i] == "e" || cadena[i] == "i" || cadena[i] == "o" || cadena[i] == "u") {
            contadorVocal++;
        }
    }
    return console.log(contadorVocal);
    
}
contarVocales("Pepe es el mejor");

// Ejercicio 3. Haz una función (esPrimo) para determina si un número es primo
// Valores de prueba: 29
// Salida: 29 es primo

function esPrimo(num) {
    esPrimo = false;
    
    if(num <= 1) {
        esPrimo = false;
    }else if (num % num == 0 && num % 1 == 0){
        esPrimo = true;
    }
    
    if(esPrimo) {
        console.log(num + " es primo");
    }else{
        console.log(num + " no es primo");
    }
} 

esPrimo(29);

// Ejercicio 4. Dado un número de 3 dígitos, escribe una función (invertirNumero) para invertir sus cifras
// Valores de prueba: 123
// Salida: 321

function invertirNumero(num) {
    let cadenaNumero = num.toString();
    let cadenaInvertida = cadenaNumero.split("").reverse().join("");

    let convertirInt = parseInt(cadenaInvertida);
    
    console.log(convertirInt);
}

invertirNumero(123);

// Ejercicio 5. Crea una función (longitudes) que reciba un array de strings y devuelva un array con la longitud de cada string
// Valores de prueba: ["Hola", "JavaScript", "GPT"]
// Salida: [4, 10, 3]

function longitudes (arr) {
    
    let arrSalida =  [];
    for (let i = 0; i < arr.length; i++) {
        // arrSalida.push(arr[i].length);
        let contador = 0;
        for (let j = 0; j < arr[i].length; j++) {
            contador += 1;
        }
        arrSalida.push(contador);
    }
    console.log(arrSalida);
}

longitudes(["Hola", "JavaScript", "GPT"]);

// Ejercicio 6. Haz una función (modificarX) que demuestre el scope de variables globales y locales
// Valores de prueba: x = 10 (global), dentro de la función x = 20
// Salida:
// Dentro de la función: 20
// Fuera de la función: 10
let x = 10;

function modificarX() {
    let x = 20;
    console.log(x);
}

console.log(x);
modificarX();


// Ejercicio 7. Escribe una función (convertirANumero) que convierta un string a número y devuelva un error si no es posible
// Valores de prueba: "123", "abc"
// Salida: 123, Error: No es un número válido

///////////////// REVISAR porque lo estoy haciendo con array y debe ser strings
function convertirANumeros(arr) {
    let arrNum = [];
    for (let i = 0; i < arr.length; i++) {
        let converNum = parseInt(arr[i]);

        if(Number.valueOf(converNum)) {
            arrNum.push(converNum);
        }else {
            console.log("Error: no es un número válido"); 
        };
    }
    console.log(arrNum);
}
convertirANumeros(["123", "abc"]);

// Ejercicio 8. Crea una función (dividirArray) que divida los elementos de un array entre un divisor y capture divisiones por cero
// Valores de prueba: [10, 20, 30], divisor = 0
// Salida: Error: División por cero

function dividirArray(arr, dividendo) {
    let arrDidivida = [];
    for (let i = 0; i < arr.length; i++) {
        if(dividendo == 0){
            console.log("Error: División por cero");
        }else {
            let dividido = arr[i]/dividendo;
            arrDidivida.push(dividido);
        }
    }
    if(!arrDidivida.length == 0){
        console.log("resultado dividido: "+ arrDidivida);
    }
    
}
dividirArray([10, 20, 30], 2);

// Ejercicio 9. Haz una función (generarAleatorios) que genere 5 números aleatorios entre 1 y 100 y los ordene de menor a mayor
// Valores de prueba: N/A
// Salida: [3, 14, 22, 57, 91] (ejemplo)

function generarAleatorios() {
    let bandera = 0;
    let arrRandom = [];
    while (bandera < 5) {
        let numRandom = Math.floor(Math.random() * 100) + 1;
        arrRandom.push(numRandom);
        bandera++;
    }
    let arrOrdenada = arrRandom.sort((a, b) => a - b);
    console.log("Números ordenados "+ arrOrdenada);
}

generarAleatorios();

// Ejercicio 10. Crea una función (raicesCuadradas) que reciba un array de números y devuelva un array con la raíz cuadrada de cada número
// Valores de prueba: [4, 16, 25, 36]
// Salida: [2, 4, 5, 6]

function raicesCuadradas(arr) {
    let arrCuadrado = [];
    arr.forEach(num => {
        let cuadrado = Math.sqrt(num);
        arrCuadrado.push(cuadrado);
    });
    console.log("Ejercicio 10: " + arrCuadrado);
}
raicesCuadradas([4, 16, 25, 36]);

// Ejercicio 11. Escribe una función (calcularEdad) que reciba una fecha de nacimiento y devuelva la edad actual
// Valores de prueba: "2000-05-15"
// Salida: 25

function calcularEdad(date) {
    let anios = new Date(date);
    let hoy = new Date();
    let edad = hoy.getFullYear() - anios.getFullYear();
    
    
    console.log("Ejercicio 11: " + edad);
}

calcularEdad("2000-05-15");

// Ejercicio 12. Crea una función (diaSemana) que reciba una fecha y devuelva el día de la semana correspondiente
// Valores de prueba: "2025-11-20"
// Salida: Jueves

function diaSemana(date) {
    let fecha = new Date(date);
    let dia = fecha.getDay();
    console.log("Ejercicio 12: ");
    switch (dia) {
        case 1:
            console.log("Lunes");
            break;
        case 2:
            console.log("Martes");
            break;
        case 3:
            console.log("Miercoles");
            break;
        case 4:
            console.log("Jueves");
            break;
        case 5:
            console.log("Viernes");
            break;
        case 6:
            console.log("Sábado");
            break;
        case 7:
            console.log("Domingo");
        default:
            console.log("Día no válido");
            break;
    }
}

diaSemana("2025-11-20");

// Ejercicio 13. Haz una función (palabraMasLarga) que reciba un string y devuelva la palabra más larga
// Valores de prueba: "El conocimiento es poder"
// Salida: conocimiento

function palabraMasLarga(cadena){
    let cadenaDividida = cadena.split(" ");
    let masLarga = "";
    for (let i = 0; i < cadenaDividida.length; i++) {
        if(cadenaDividida[i] == ",") {
            
        }
    }
    console.log("Ejercicio 13: "+ cadenaDividida);
}

palabraMasLarga("El conocimiento es poder");

// Ejercicio 14. Crea una función (dosDecimales) que reciba un número y lo devuelva con 2 cifras decimales
// Valores de prueba: 12.3456
// Salida: 12.35

function dosDecimales(num) {
    return num.toFixed(2);
}
console.log("Ejercicio 14: "+dosDecimales(12.3456));

// Ejercicio 15. Escribe una función (filtrarPares) que reciba un array de números y devuelva solo los números pares
// Valores de prueba: [1,2,3,4,5,6]
// Salida: [2,4,6]

function filtrarPares(arr){
    let pares = [];
    
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] % 2 == 0){
            pares.push(arr[i]);
        }
    }

    console.log("Ejercicio 15: " + pares);
}
filtrarPares([1,2,3,4,5,6]);

// Ejercicio 16. Crea una función (sumaArray) que reciba un array de números y devuelva la suma de sus elementos
// Valores de prueba: [5,10,15]
// Salida: 30

function sumaArray(arr) {
    let sumaTotal = 0;
    
    arr.forEach(num => {
        sumaTotal = sumaTotal + num;
    });
    console.log("Ejercicio 16: " + sumaTotal);
}

sumaArray([5,10,15]);

// Ejercicio 17. Haz una función (ordenarPorEdad) que reciba un array de objetos {nombre, edad} y lo ordene por edad ascendente
// Valores de prueba: [{nombre:"Ana", edad:25}, {nombre:"Luis", edad:20}]
// Salida: [{nombre:"Luis", edad:20}, {nombre:"Ana", edad:25}]

function ordenarPorEdad(arr){
    let arrOrdenada = arr.sort((a, b) => a.edad - b.edad);
    console.log("Ejercicio 17: ", arrOrdenada);
}

ordenarPorEdad([{nombre:"Ana", edad:25}, {nombre:"Luis", edad:20}]);

// Ejercicio 18. Crea una función (filtrarEdad) que reciba un array de objetos {nombre, edad} y devuelva solo los mayores de 22
// Valores de prueba: [{nombre:"Ana", edad:25}, {nombre:"Luis", edad:20}]
// Salida: [{nombre:"Ana", edad:25}]

function filtrarEdad(arr){
    let filtrado = arr.filter(e => e.edad > 22);
    console.log("Ejercicio 18: ",  filtrado);
}

filtrarEdad([{nombre:"Ana", edad:25}, {nombre:"Luis", edad:20}]);

// Ejercicio 19. Escribe una función (esJSONValido) que reciba un string y determine si es un JSON válido
// Valores de prueba: '{"nombre":"Ana"}', '{"nombre":Ana}'
// Salida: Válido, Inválido

function esJSONValido(json) {
    
    try {
        let correcto = JSON.parse(json);
        console.log("Válido");
    } catch (error) {
        console.log("Inválido");
    }
}

esJSONValido('{"nombre":"Ana"}');
esJSONValido('{"nombre":Ana}');

// Ejercicio 20. Crea una función (arrayUnicoOrdenado) que reciba un array de números, elimine duplicados, los ordene descendente y devuelva un JSON
// Valores de prueba: [4, 2, 7, 4, 9, 2]
// Salida: {"resultado":[9,7,4,2]}

function arrayUnicoOrdenado(arr) {
    let sinRepe = [arr[0]];
    arr.forEach(num => {
        if(!sinRepe.includes(num)){
            sinRepe.push(num);
        }
    });

    let ordenado = sinRepe.sort((a, b) => b - a);
    let convertirJson = JSON.stringify({ resultado: ordenado});
    console.log(convertirJson);
}

arrayUnicoOrdenado([4, 2, 7, 4, 9, 2]);

// Ejercicio 21. Escribe una función (contarPalabras) que reciba un array de strings y devuelva un objeto con la cantidad de ocurrencias de cada palabra
// Valores de prueba: ["JavaScript","es","JavaScript","divertido"]
// Salida: {JavaScript:2, es:1, divertido:1}

function contarPalabras(arr) {
    
    let contador = {};

    arr.forEach(palabra => {
        if(contador[palabra]){
            contador[palabra]++;
        }else {
            contador[palabra] = 1;
        }
    });
    
    console.log(contador);

}

contarPalabras(["JavaScript","es","JavaScript","divertido"]);

//Crea una función llamada contarLetras que reciba un string y devuelva un objeto con la cantidad de veces que aparece cada letra.

function contarLetras(palabra) {
    let contador = {};
    let letras = palabra.split("");
    letras.forEach(letra => {
        if(contador[letra]){
            contador[letra]++;
        }else {
            contador[letra] = 1;
        }
    });

    return contador;

}
console.log(contarLetras("JavaScript"));
// Ejercicio 22. Crea una función (edadesDesdeFechas) que reciba un array de fechas y devuelva un array con las edades correspondientes
// Valores de prueba: ["2000-01-01", "2010-06-15"]
// Salida: [25, 15]

function edadesDesdeFechas(arr) {
    let edades = [];
    let fechaActual = new Date ();

    arr.forEach(date => {
        let fechaDada = new Date (date);
        let aniosPasados = fechaActual.getFullYear() - fechaDada.getFullYear();
        edades.push(aniosPasados);
        
    });
    
    console.log("Ejercicio 22: ", edades);   
}

edadesDesdeFechas(["2000-01-01", "2010-06-15"]);

// Ejercicio 23. Haz una función (juegoAdivinanza) que genere un número aleatorio y permita adivinar hasta acertar, devolviendo número de intentos
// Valores de prueba: Número generado: 7, secuencia de intentos: 3,5,7
// Salida: ¡Correcto! Número de intentos: 3

// Tu código aquí

// Ejercicio 24. Crea una función (invertirPalabras) que reciba un string y devuelva otro con las palabras en orden inverso
// Valores de prueba: "JavaScript es divertido"
// Salida: "divertido es JavaScript"

function invertirPalabras(cadena) {
    let cadenaSeparada = cadena.split(" ");
    let cadenaInversa = cadenaSeparada.reverse().join(" ");
    let aString = cadenaInversa.toString();
    console.log("Ejercicio 24: ", aString);
}

invertirPalabras("JavaScript es divertido");

// Ejercicio 25. Haz una función (analizarCalificaciones) que reciba un array de objetos {nombre, cal} y devuelva el promedio y el nombre con mayor calificación
// Valores de prueba: [{nombre:"Ana", cal:8}, {nombre:"Luis", cal:10}, {nombre:"Eva", cal:6}]
// Salida: { promedio: 8, nombreMax: "Luis" }

function analizarCalificaciones (alumnos) {
    let sumaTotal = alumnos.reduce((acc, alumnoActual) => {
        return acc + alumnoActual.cal;
    }, 0);
    let mayorCal = alumnos[0].cal;
    let nombreMax = alumnos[0].nombre;
    

    alumnos.forEach(alumno => {
        if(alumno.cal > mayorCal){
            mayorCal = alumno.cal;
            nombreMax = alumno.nombre;
        }

    });

    let media = sumaTotal / alumnos.length;

    const resultado = {
        promedio : media,
        nombreMax : nombreMax
    };

    console.log(resultado);
}

analizarCalificaciones([{nombre:"Ana", cal:8}, {nombre:"Luis", cal:10}, {nombre:"Eva", cal:6}]);

// Ejercicio 26. Crea una función (fibonacci) que genere un array con los primeros 10 números de Fibonacci
// Valores de prueba: N/A
// Salida: [0,1,1,2,3,5,8,13,21,34]

// Tu código aquí

// Ejercicio 27. Crea una función (agregarAlFinal) que reciba un array y un valor, y agregue el valor al final.
// Valores de prueba: [1,2,3], 4
// Salida: [1,2,3,4]

function agregarAlFinal(arr, num){
    arr.push(num);
    console.log("Ejercicio 27: ", arr);
}

agregarAlFinal([1,2,3], 4);

// Ejercicio 28. Crea una función (filtrarStrings) que reciba un array de strings y devuelva solo los que tienen más de 5 caracteres
// Valores de prueba: ["Hola", "JavaScript", "GPT", "Asistente"]
// Salida: ["JavaScript", "Asistente"]

function filtrarStrings(arr) {
    let mayorCinco = [];

    for (let i = 0; i < arr.length; i++) {
        if(arr[i].length > 5){
            mayorCinco.push(arr[i]);
        }
    }

    console.log(mayorCinco);
}

filtrarStrings(["Hola", "JavaScript", "GPT", "Asistente"]);

// Ejercicio 29. Haz una función (ordenarYFiltrar) que reciba un array de números y un valor mínimo, devuelva solo los números mayores al valor y ordenados descendente
// Valores de prueba: [4,7,1,9,2], minValor = 5
// Salida: [9,7]

function ordenarYFiltrar (arr, min) {
    let nuevaArray = [].sort((a,b) => a - b);
    
    arr.forEach(num => {
        if(num > min) {
            nuevaArray.push(num);
        }
    });

    let arrayOrdenada = nuevaArray.sort((a,b) => b - a);

    console.log(arrayOrdenada);
}

ordenarYFiltrar([4,7,1,9,2], 5);

// Ejercicio 30. Crea una función (aplicarDescuento) que reciba un array de objetos {producto, precio} y aplique 10% de descuento a precios mayores a 100
// Valores de prueba: [{producto:"Laptop", precio:1200}, {producto:"Mouse", precio:50}]
// Salida: [{producto:"Laptop", precio:1080}, {producto:"Mouse", precio:50}]

function aplicarDescuento(arr) {
    let descuento = 0.9;
    
    arr.forEach(producto => {
        if(producto.precio > 100){
            producto.precio = producto.precio  * descuento;
        }
    });

    console.log(arr);
}

aplicarDescuento([{producto:"Laptop", precio:1200}, {producto:"Mouse", precio:50}]);

// Ejercicio 31. Crea una función (eliminarUltimo) que reciba un array y elimine el último elemento.
// Valores de prueba: [1,2,3]
// Salida: [1,2]

function eliminarUltimo(arr) {
    arr.pop();
    console.log(arr);
}

eliminarUltimo([1,2,3]);

// Ejercicio 32. Haz una función (parOImpar) que determine si un número es par o impar usando operador ternario
// Valores de prueba: 7, 8
// Salida: Impar, Par

function parOImpar(num) {
    if(num % 2 == 0){
        console.log("Par");
    }else {
        console.log("Impar");
    }
}

parOImpar(7);
parOImpar(8);

// Ejercicio 33. Crea una función (entre10y20) que determine si un número está entre 10 y 20 inclusive
// Valores de prueba: 15, 25
// Salida: true, false

function entre10y20 (num) {
    if(num >= 10 && num <= 20) {
        return true;
    }else {
        return false;
    }

}

entre10y20(15);
entre10y20(25);

// Ejercicio 34. Crea una función (agregarAlInicio) que reciba un array y un valor, y agregue el valor al inicio.
// Valores de prueba: [2,3,4], 1
// Salida: [1,2,3,4]

function agregarAlInicio (arr, num) {
    arr.unshift(num);
    console.log(arr);
}


agregarAlInicio([2,3,4], 1);

// Ejercicio 35. Crea una función (procesarString) que reciba un string, verifique si empieza con "Hola" y termina con "!" y lo repita 3 veces
// Valores de prueba: "Hola mundo!"
// Salida: true, "Hola mundo!Hola mundo!Hola mundo!"

function procesarString (mensaje) {
    
    let ultimocaracter = mensaje[mensaje.length - 1];
    
    let cadenaNueva = [];

    if(mensaje.startsWith("Hola") && ultimocaracter == "!") {
        for (let i = 0; i < 3; i++) {
            cadenaNueva.push(mensaje);
        }
        let cadenaSinComillas = cadenaNueva.join("").replaceAll(",", "");
        console.log(true +", " + cadenaSinComillas);
    }else {
        console.log(false);
    }
    

    
}

procesarString("Hola mundo!");

// Ejercicio 36. Crea una función (duplicarArray) que reciba un array de números y devuelva un array con el doble de cada número.
// Valores de prueba: [1,2,3]
// Salida: [2,4,6]

function duplicarArray(arr) {
    
    let duplicado = arr.map(num => num * 2);
    console.log(duplicado);

}
duplicarArray([1,2,3]);

// Ejercicio 37. Crea una función (mayoresDeEdad) que reciba un array de edades y devuelva solo las mayores de 18 usando filter.
// Valores de prueba: [12,19,23,15]
// Salida: [19,23]

function mayoresDeEdad(arr) {
    let mayores = arr.filter(num => num > 18);
    console.log(mayores);

}

mayoresDeEdad([12,19,23,15]);
// Ejercicio 38. Crea una función (verificarArray) que reciba un array de números y devuelva {algunNegativo, todosPositivos} usando some y every
// Valores de prueba: [1,2,-3,4]
// Salida: {algunNegativo:true, todosPositivos:false}

function verificarArray(arr) {
    let negativo = arr.some(num => num < 0);
    let positivos = arr.every(num => num > 0);

    const resultado = {
        algunNegativo :  negativo, 
        todosPositivos : positivos
    }

    console.log(resultado);

}   

verificarArray([1,2,-3,4]);

// Ejercicio 39. Crea una función (primerMayor10) que reciba un array de números y devuelva el primer número mayor que 10 usando find
// Valores de prueba: [3,7,12,8]
// Salida: 12

function primerMayor10 (arr) {
    let primer10 = arr.find(num => num > 10);
    console.log(primer10);
}

primerMayor10([3,7,12,8]);

// Ejercicio 40. Crea una función (convertirBooleano) que reciba un valor y lo convierta a booleano mostrando también su tipo
// Valores de prueba: 0, "hola"
// Salida: {valorBooleano:false, tipo:'boolean'}, {valorBooleano:true, tipo:'boolean'}

function convertirBooleano (valorIntroducido) {
    let esBoolean = false;
    
    if(valorIntroducido !== 0) {
        esBoolean = true;
    }

    let tipoEs;
    if(typeof valorIntroducido === 'boolean'){
        tipoEs = valorIntroducido;
    }else {
        tipoEs = Boolean(valorIntroducido);
    }

    const valor = {
        valorBooleano : esBoolean,
        tipo : typeof tipoEs
    }

    console.log(valor);

}

convertirBooleano(0);
convertirBooleano("Hola");

// Ejercicio 41. Crea una función (esEntero) que determine si un número es entero usando Number.isInteger
// Valores de prueba: 5, 3.14
// Salida: true, false

function esEntero(num) {
    
    if(Number.isInteger(num)) {
        return true;
    }else {
        return false;
    }
}
console.log("Ejercicio 41");
console.log(esEntero(5));
console.log(esEntero(3.14));

// Ejercicio 42. Crea una función (diasHastaFinDeAno) que reciba un objeto Date y devuelva la cantidad de días hasta fin de año
// Valores de prueba: new Date("2025-11-20")
// Salida: 41

function diasHastaFindeAno (date) {
    let fecha = date;
    let finAno = new Date("2025-12-31");
    let diferencia = finAno - fecha;


    console.log(diferencia);

}

diasHastaFindeAno(new Date("2025-11-20"));

// Ejercicio 43. Crea una función (validarPositivo) que lance un error si el número es negativo
// Valores de prueba: -5
// Salida: "Número negativo no permitido"

function validarPositivo (num) {
    if(num < 0) {
        return console.error("Número negativo no permitido");
        
    }

}

validarPositivo(-5);

// Ejercicio 44. Crea una función (filtrarUsuarios) que reciba un array de objetos {nombre, edad} y devuelva solo los mayores de 18
// Valores de prueba: [{nombre:"Ana", edad:25},{nombre:"Luis", edad:17}]
// Salida: [{nombre:"Ana", edad:25}]

function filtrarUsuarios (usuarios) {
    let mayores = usuarios.filter(usuarios => usuarios.edad > 18);
    console.log(mayores);

}

filtrarUsuarios([{nombre:"Ana", edad:25},{nombre:"Luis", edad:17}]);

// Ejercicio 45. Crea una función (nombresMayusculas) que reciba un array de objetos {nombre} y devuelva un array de nombres en mayúsculas
// Valores de prueba: [{nombre:"Ana"},{nombre:"Luis"}]
// Salida: ["ANA","LUIS"]

function nombresMayusculas (usuarios) {
    let nombres = usuarios.map(usuarios => usuarios.nombre.toUpperCase());

    console.log(nombres);
}

nombresMayusculas([{nombre:"Ana"},{nombre:"Luis"}]);

// Ejercicio 46. Crea una función (cuadradosPares) que reciba un array de números y devuelva un array con el cuadrado de los números pares
// Valores de prueba: [1,2,3,4]
// Salida: [4,16]

function cuadradosPares (arr) {
    let pares = arr.filter(num => num % 2 == 0);
    
    let cuadrados = pares.map(num => Math.pow(num, 2));

    console.log(cuadrados);

}

cuadradosPares([1,2,3,4]);

// Ejercicio 47. Crea una función (contieneValor) que reciba un array y un valor, y determine si el array contiene ese valor usando includes
// Valores de prueba: [1,2,3], 2; [1,2,3], 5
// Salida: true, false

function contieneValor(arr, valor) {
    let siContiene = false;
    if(arr.includes(valor)){
        return siContiene = true;
    }
    return siContiene;
}

console.log(contieneValor([1,2,3], 2));
console.log(contieneValor([1,2,3], 5));

// Ejercicio 48. Crea una función (eliminarElementoIndice) que reciba un array y un índice, y elimine el elemento en ese índice.
// Valores de prueba: [1,2,3,4], 2
// Salida: [1,2,4]

function eliminarElementoIndice(arr, indice){
    
    arr.splice(indice, 1);
    
    console.log("Ejercicio 48: ", arr);
}

eliminarElementoIndice([1,2,3,4], 2);

// Ejercicio 49. Crea una función (repetirTexto) que reciba un string y un número N, y devuelva el string repetido N veces
// Valores de prueba: "Hola",3
// Salida: "HolaHolaHola"

function repetirTexto (texto, num) {
    console.log(texto.repeat(num));

}

repetirTexto("Hola",3);

// Ejercicio 50. Crea una función (copiarArray) que reciba un array y devuelva una copia.
// Valores de prueba: [1,2,3]
// Salida: [1,2,3]

function copiarArray(arr) {
    let copia = [...arr];
    console.log(copia);
}

copiarArray([1, 2, 3]);

//Crea una función llamada aptoParaConducir que reciba un número edad y devuelva:
//"Puede conducir" si la edad es mayor o igual a 18
//"No puede conducir" si la edad es menor de 18 

function aptoParaConducir(edad) {
    return edad>=18? "Puede conducir":"No puede conducir";
}

console.log(aptoParaConducir(17));
console.log(aptoParaConducir(20));


//Crea una función llamada clasificarNota que reciba un número del 0 al 10 y devuelva:
//"Suspenso" si la nota es menor que 5
//"Aprobado" si la nota está entre 5 y 6.9
//"Notable" si está entre 7 y 8.9
//"Sobresaliente" si está entre 9 y 10

function clasificarNota(nota){
    return nota < 5 ? "Suspendo" :
            nota < 6.9 ? "Aprobado":
            nota < 8.9 ? "Notable":
            "Sobresaliente";
}

console.log(clasificarNota(8));
console.log(clasificarNota(10));


//1️⃣ Crea un objeto Date con la fecha actual y muestra:
//El año
//El mes
//El día del mes

let fechaHoy = new Date();
console.log(fechaHoy);
let anio = fechaHoy.getFullYear();
let mes = fechaHoy.getMonth()+1;
let dia = fechaHoy.getDate();

console.log("Hoy es "+dia+" de "+mes+" del año "+ anio);


//2️⃣ Crea una función esFinDeSemana(fecha) que reciba un objeto Date y devuelva true si es sábado o domingo, y false si no.

function esFinDeSemana(fecha) {
    let fechaAnalizar = new Date(fecha);
    let dia = fechaAnalizar.getDay();

    if(dia == 6 || dia == 7) {
        return true;
    }else {
        return false;
    }
}

console.log(esFinDeSemana("2025-12-09"));
console.log(esFinDeSemana("2025-12-06"));

//3️⃣ Crea una función que reciba una fecha y devuelva el nombre del día de la semana (lunes, martes…).

function diaSemana(fecha) {
    let fechaAnalizar = new Date(fecha);
    let diaSemana = fechaAnalizar.getDay();
    switch (diaSemana) {
        case 1:
            return "Lunes"
        case 2:
            return "Martes"
        case 3:
            return "Miercoles"
        case 4: 
            return "Jueves"
        case 5:
            return "Viernes"
        case 6:
            return "Sábado"
        case 7:
            return "Domingo"
        default:
            return "No valido";
    }
}

console.log(diaSemana("2025-12-09"));
console.log(diaSemana("2025-12-06"));


//4️⃣ Crea una función sumarDias(fecha, dias) que devuelva una nueva fecha con X días sumados.

function sumarDias(fecha, dias) {
    let date = new Date(fecha);
    let msBase = date.getTime();
    let aSumar = dias * (1000 * 60 *60 *24);
    let fechaSumada = msBase + aSumar;
    return new Date(fechaSumada);
}

console.log(sumarDias("2025-12-09", 2));