const formConsulta = document.getElementById("form-consulta");
const campoNumeroCasa = document.getElementById("numero-casa");
const mensagemErro = document.getElementById("mensagem-erro");

const secaoResultado = document.getElementById("resultado");
const resultadoCasa = document.getElementById("resultado-casa");
const resultadoDiaSemana = document.getElementById("resultado-dia-semana");
const resultadoData = document.getElementById("resultado-data");
const resultadoHorario = document.getElementById("resultado-horario");

const botaoCalendario = document.getElementById("botao-calendario");
const botaoFuturas = document.getElementById("botao-futuras");
const containerDatasFuturas = document.getElementById("datas-futuras");

let numeroCasaSelecionada = null;
let datasDaCasaSelecionada = [];

function formatarNumeroCasa(numeroCasa) {
    return String(numeroCasa).padStart(2, "0");
}

function formatarDiaDaSemana(data) {
    return data.toLocaleDateString("pt-BR", {
        weekday: "long"
    });
}

function formatarDataCompleta(data) {
    return data.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}

function validarNumeroCasa(valor) {
    const numeroCasa = Number(valor);

    if (!Number.isInteger(numeroCasa)) {
        return null;
    }

    if (numeroCasa < 1 || numeroCasa > CONFIG.quantidadeCasas) {
        return null;
    }

    return numeroCasa;
}

function exibirResultado(numeroCasa) {
    numeroCasaSelecionada = numeroCasa;

    datasDaCasaSelecionada = obterProximasDatasDaCasa(
        numeroCasa,
        CONFIG.quantidadeDatasFuturas
    );

    const proximaData = datasDaCasaSelecionada[0];

    resultadoCasa.textContent = formatarNumeroCasa(numeroCasa);
    resultadoDiaSemana.textContent = formatarDiaDaSemana(proximaData);
    resultadoData.textContent = formatarDataCompleta(proximaData);

    resultadoHorario.textContent =
        `às ${String(CONFIG.horarioEvento.hora).padStart(2, "0")}:` +
        `${String(CONFIG.horarioEvento.minuto).padStart(2, "0")}`;

    secaoResultado.classList.remove("oculto");
    containerDatasFuturas.classList.add("oculto");
    botaoFuturas.textContent = "Ver próximas datas";
}

function renderizarDatasFuturas() {
    containerDatasFuturas.innerHTML = "";

    const datasFuturas = datasDaCasaSelecionada.slice(1);

    datasFuturas.forEach(data => {
        const item = document.createElement("div");
        item.className = "item-data-futura";

        const textoData = document.createElement("span");

        textoData.textContent =
            `${formatarDiaDaSemana(data)}, ${formatarDataCompleta(data)}`;

        const botaoAdicionar = document.createElement("button");

        botaoAdicionar.type = "button";
        botaoAdicionar.textContent = "Adicionar";

        botaoAdicionar.addEventListener("click", function () {
            const link = gerarLinkGoogleAgenda(
                data,
                numeroCasaSelecionada
            );

            window.open(link, "_blank", "noopener,noreferrer");
        });

        item.appendChild(textoData);
        item.appendChild(botaoAdicionar);

        containerDatasFuturas.appendChild(item);
    });
}

formConsulta.addEventListener("submit", function (event) {
    event.preventDefault();

    mensagemErro.textContent = "";

    const numeroCasa = validarNumeroCasa(campoNumeroCasa.value);

    if (numeroCasa === null) {
        mensagemErro.textContent = "Informe um número de casa entre 1 e 20.";
        secaoResultado.classList.add("oculto");
        return;
    }

    exibirResultado(numeroCasa);
});

botaoCalendario.addEventListener("click", function () {
    if (!numeroCasaSelecionada || datasDaCasaSelecionada.length === 0) {
        return;
    }

    const link = gerarLinkGoogleAgenda(
        datasDaCasaSelecionada[0],
        numeroCasaSelecionada
    );

    window.open(link, "_blank", "noopener,noreferrer");
});

botaoFuturas.addEventListener("click", function () {
    const estaOculto =
        containerDatasFuturas.classList.contains("oculto");

    if (estaOculto) {
        renderizarDatasFuturas();
        containerDatasFuturas.classList.remove("oculto");
        botaoFuturas.textContent = "Ocultar próximas datas";
    } else {
        containerDatasFuturas.classList.add("oculto");
        botaoFuturas.textContent = "Ver próximas datas";
    }
});