const key = "062615a2a443e921375e1e7ac5f9cfab";

function pesquisarCidade() {
    const cidade = document.getElementById('BtnCity').value;
    console.log(cidade);
    DadosAPI(cidade);
}

async function DadosAPI(cidade) {

    let dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`).then(resposta => resposta.json());

    console.log(dados)
    trocarDados(dados)


}

function trocarDados(dados) { 

    document.getElementById('nomeCidade').innerHTML = dados.name;
    document.getElementById('temperatura').innerHTML = Math.floor(dados.main.temp) + "° c";
    document.getElementById('umidade').innerHTML = "Umidade: " + dados.main.humidity + "%";
    document.getElementById('previsao').innerHTML = dados.weather[0].description;
    document.getElementById('img-icone').src = "http://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";
}

