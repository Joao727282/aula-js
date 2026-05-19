function calculadora(numero1, numero2, operacao){
    if(operacao === "soma") {
        return numero1 + numero2;

    } else if(operacao === "subtracao") {
        return numero1 - numero2;

} else if(operacao === "multiplicacao") {
        return numero1 * numero2;

} else if (operacao === "divisao"){
    if (numero2 === 0) {
    return "zero não é permitido na divisão";

}
  return numero1 / numero2;
} else {
    return "Operação inválida";
}
}



console.log(calculadora(10, 5, "soma"));
console.log(calculadora(10, 5, "subtracao"));
console.log(calculadora(10, 5, "multiplicacao"));
console.log(calculadora(0, 10, "divisao")); 
