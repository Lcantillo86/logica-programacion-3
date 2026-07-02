function calcularFactorial(){

    let numero = Number(document.getElementById("numero").value);

    if(isNaN(numero) || numero < 0){

        document.getElementById("resultado").textContent =
            "Ingrese un número válido.";

        return;

    }

    let factorial = 1;

    for(let i = 1; i <= numero; i++){

        factorial *= i;

    }

    document.getElementById("resultado").textContent =
        "El factorial de " + numero + " es: " + factorial;

}