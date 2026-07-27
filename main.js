

const n1 = document.querySelector("#n1");
const n2 = document.querySelector("#n2");
const resultado = document.querySelector("span");


    function somar() {
    resultado.innerHTML = Number(n1.value) + Number(n2.value);
}
    function subtrair() {
    resultado.innerHTML = Number(n1.value) - Number(n2.value);
}
    function multiplicar() {
    resultado.innerHTML = Number(n1.value) * Number(n2.value);
}
    function dividir() {
    resultado.innerHTML = Number(n1.value) / Number(n2.value);
}

