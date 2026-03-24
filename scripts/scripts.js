const botao = document.getElementById("botaoLike");
const corpoPagina = document.body;
const caixa = document.getElementById("caixa");
const titulo = document.getElementById("titulo");
const texto = document.getElementById("texto");

let curtido = false;
botao.addEventListener("click", () => {
    if(curtido === false) {
       titulo.innerText = "👍 Não curtido"
        botao.innerText = "❤️ Curtir";
       texto.innerText = "Clique no botão para curtir "
        curtido = true; 
    }

    else {
        titulo.innerText = "❤️ Curtido"
        botao.innerText = "👍 Descurtir";
        texto.innerText = "Clique no botão para descurtir"
        curtido = false;
    }
})
