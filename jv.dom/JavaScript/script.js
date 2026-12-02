
// ATIVIDADE 1 - Alterar título

let titulo = document.getElementById("titulo");

document.getElementById("alterarTitulo")
.addEventListener("click", function() {
    titulo.textContent = "Estou aprendendo DOM!";
});


// ATIVIDADE 2 - Inverter cores

function inverterCor(id, cor) {
    let botao = document.getElementById(id);
    let invertido = false;

    botao.addEventListener("click", function() {
        if (invertido == false) {
            botao.style.backgroundColor = "white";
            botao.style.color = cor;
            botao.style.border = "2px solid " + cor;
            invertido = true;
        } else {
            botao.style.backgroundColor = cor;
            botao.style.color = "white";
            botao.style.border = "none";
            invertido = false;
        }
    });
}

inverterCor("vermelho", "red");
inverterCor("verde", "green");


// ATIVIDADE 3 - Mostrar nome

let nome = document.getElementById("nome");
let resultado = document.getElementById("resultado");

document.getElementById("mostrar")
.addEventListener("click", function() {
    resultado.textContent = "Visitante: " + nome.value;
});

document.getElementById("limpar")
.addEventListener("click", function() {
    nome.value = "";
    resultado.textContent = "";
});


// ATIVIDADE 4 - Mostrar e esconder dicas

let dica = document.getElementById("dica");
let botaoDica = document.getElementById("alternar");

botaoDica.addEventListener("click", function() {
    if (dica.style.display == "none") {
        dica.style.display = "block";
        botaoDica.textContent = "Esconder";
    } else {
        dica.style.display = "none";
        botaoDica.textContent = "Mostrar";
    }
});


// ATIVIDADE 5 - Contador de curtidas

let contador = 0;
let numero = document.getElementById("numero");

document.getElementById("adicionar")
.addEventListener("click", function() {
    contador++;
    numero.textContent = contador;
});

document.getElementById("zerar")
.addEventListener("click", function() {
    contador = 0;
    numero.textContent = contador;
});


// ATIVIDADE 6 - Painel de cores

let caixa = document.getElementById("caixa");
let statusCor = document.getElementById("status");

function mudarCor(cor) {
    caixa.style.backgroundColor = cor;
    statusCor.textContent = "Cor selecionada: " + cor;
}

document.getElementById("azul").addEventListener("click", function() {
    mudarCor("azul");
});

document.getElementById("rosa").addEventListener("click", function() {
    mudarCor("pink");
});

document.getElementById("roxo").addEventListener("click", function() {
    mudarCor("purple");
});

document.getElementById("restaurar").addEventListener("click", function() {
    caixa.style.backgroundColor = "gray";
    statusCor.textContent = "Nenhuma cor selecionada";
});


// ATIVIDADE 7 - Indicador de cuidados

let ligado = false;

let estado = document.getElementById("estado");
let indicador = document.getElementById("indicador");

function ligar() {
    ligado = true;
    estado.textContent = "CUIDADOS ATIVADOS";
    indicador.style.backgroundColor = "green";
}

function desligar() {
    ligado = false;
    estado.textContent = "CUIDADOS DESATIVADOS";
    indicador.style.backgroundColor = "red";
}

document.getElementById("ligar")
.addEventListener("click", ligar);

document.getElementById("desligar")
.addEventListener("click", desligar);

document.getElementById("alternarMaquina")
.addEventListener("click", function() {
    if (ligado == false) {
        ligar();
    } else {
        desligar();
    }
});
