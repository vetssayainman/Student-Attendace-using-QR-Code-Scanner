
let T;
let principal;
let P;
let simpleInt;

console.log(
    "%c QR SCANNER ",
    "background: black; color: lime; padding: 10px; border-radius: 5px;"
);


document.getElementById("sumita").onclick = function() {

    principal = document.getElementById("Pval").value;
    principal = Number(principal);

    T = document.getElementById("Tval").value;
    T = Number(T);

    P = document.getElementById("percent").value;
    P = Number(P);

    simpleInt = principal * P * T ;

    document.getElementById("mytext").textContent = simpleInt;



}

let fonts = 10;
let multifont = fonts * 3;

function bigd(){
    document.getElementById('bbc').style.fontSize= multifont + "px"
}



