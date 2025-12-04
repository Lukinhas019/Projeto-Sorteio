

function GenerateNumber () {

    const num1 = document.querySelector(".numero1 input").value;
    const num2 = document.querySelector(".numero2 input").value;

    if (num1 <= num2) {
        const resultado = Math.floor(Math.random() * (num2 - num1) + num1);
        alert("O número sorteado foi:" + resultado);
    }
    else (alert ("O primeiro número deve ser MENOR que o segundo!"))



}