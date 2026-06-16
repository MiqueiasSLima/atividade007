const botaoTema = document.getElementById("botaoTema");


botaoTema.addEventListener("click", ()=> {

    const caracteBotao = botaoTema.textContent;
    const temaAtual = localStorage.getItem("tema");
    document.body.classList.remove(temaAtual);
    const novoTema = temaAtual === "light" ? "dark" : "light";
    document.body.classList.add(novoTema);
    localStorage.setItem("tema", novoTema);
    botaoTema.textContent = caracteBotao === "⏾" ? "☀︎" : "⏾"; 

});

document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;
    localStorage.setItem("CEP", cepInformado);

    if(!(cepInformado.length === 8)){
        return;
    }

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if(!data.erro){
                document.getElementById('logradouro').value = data.logradouro;
                localStorage.setItem("Logradouro", data.logradouro);

                document.getElementById('bairro').value = data.bairro;
                localStorage.setItem("Bairro", data.bairro);

                document.getElementById('cidade').value = data.localidade;
                localStorage.setItem("Cidade", data.localidade);

                document.getElementById('estado').value = data.uf;
                localStorage.setItem("Estado", data.uf);
            }else{
                alert("CEP não encontrado");
            }
        })
        .catch(error => console.error("Erro ao buscar ao CEP: ", error))

});

function cadastrar(){
    document.getElementById('cep').value = null;
    document.getElementById('logradouro').value = null;
    document.getElementById('bairro').value = null;
    document.getElementById('cidade').value = null;
    document.getElementById('estado').value = null;
    document.getElementById('numero').value = null;

    localStorage.setItem("CEP", "");
    localStorage.setItem("Logradouro", "");
    localStorage.setItem("Bairro", "");
    localStorage.setItem("Cidade", "");
    localStorage.setItem("Estado", "");
    localStorage.setItem("Numero", "");
}

document.getElementById("numero").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const numeroInformado = elemento.value;

    localStorage.setItem("Numero", numeroInformado);

});


document.addEventListener('DOMContentLoaded', () => {
    const temaSalvo = localStorage.getItem("tema");

    const cepSalvo = localStorage.getItem("CEP");
    const logradouroSalvo = localStorage.getItem("Logradouro");
    const bairroSalvo = localStorage.getItem("Bairro");
    const cidadeSalvo = localStorage.getItem("Cidade");
    const estadoSalvo = localStorage.getItem("Estado");
    const numeroSalvo = localStorage.getItem("Numero");

    document.getElementById('cep').value = cepSalvo;
    document.getElementById('logradouro').value = logradouroSalvo;
    document.getElementById('bairro').value = bairroSalvo;
    document.getElementById('cidade').value = cidadeSalvo;
    document.getElementById('estado').value = estadoSalvo;
    document.getElementById('numero').value = numeroSalvo;


    if(temaSalvo === "dark"){
        document.body.classList.add("dark");
        document.body.classList.remove("light");
        botaoTema.textContent = '⏾';
    }else{
        document.body.classList.remove("dark");
        document.body.classList.add("light");
        botaoTema.textContent = '☀︎';
    }
});
