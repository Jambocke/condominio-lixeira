function criarDataLocal(dataIso) {
    const [ano, mes, dia] = dataIso.split("-").map(Number);

    return new Date(ano, mes - 1, dia);
}

function adicionarDias(data, quantidade) {
    const novaData = new Date(data);
    novaData.setDate(novaData.getDate() + quantidade);

    return novaData;
}

function ehDiaDaEscala(data) {
    return CONFIG.diasDaEscala.includes(data.getDay());
}

function proximaDataDaEscala(dataAtual) {
    let data = adicionarDias(dataAtual, 1);

    while (!ehDiaDaEscala(data)) {
        data = adicionarDias(data, 1);
    }

    return data;
}

function proximaCasa(numeroCasa) {
    return numeroCasa === CONFIG.quantidadeCasas
        ? 1
        : numeroCasa + 1;
}

function gerarOcorrencias(quantidade) {
    const ocorrencias = [];

    let dataAtual = criarDataLocal(CONFIG.dataBase);
    let casaAtual = CONFIG.casaBase;

    ocorrencias.push({
        data: dataAtual,
        casa: casaAtual
    });

    while (ocorrencias.length < quantidade) {
        dataAtual = proximaDataDaEscala(dataAtual);
        casaAtual = proximaCasa(casaAtual);

        ocorrencias.push({
            data: dataAtual,
            casa: casaAtual
        });
    }

    return ocorrencias;
}

function obterProximasDatasDaCasa(numeroCasa, quantidade) {
    const resultados = [];
    let dataAtual = criarDataLocal(CONFIG.dataBase);
    let casaAtual = CONFIG.casaBase;

    while (resultados.length < quantidade) {
        if (casaAtual === numeroCasa && dataAtual >= new Date()) {
            resultados.push(new Date(dataAtual));
        }

        dataAtual = proximaDataDaEscala(dataAtual);
        casaAtual = proximaCasa(casaAtual);
    }

    return resultados;
}