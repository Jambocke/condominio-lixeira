function adicionarMinutos(data, minutos) {
    const novaData = new Date(data);
    novaData.setMinutes(novaData.getMinutes() + minutos);

    return novaData;
}

function aplicarHorarioEvento(data) {
    const dataComHorario = new Date(data);

    dataComHorario.setHours(
        CONFIG.horarioEvento.hora,
        CONFIG.horarioEvento.minuto,
        0,
        0
    );

    return dataComHorario;
}

function formatarDataIcs(data) {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    const hora = String(data.getHours()).padStart(2, "0");
    const minuto = String(data.getMinutes()).padStart(2, "0");
    const segundo = String(data.getSeconds()).padStart(2, "0");

    return `${ano}${mes}${dia}T${hora}${minuto}${segundo}`;
}

function gerarConteudoIcs(data, numeroCasa) {
    const inicio = aplicarHorarioEvento(data);

    const fim = adicionarMinutos(
        inicio,
        CONFIG.horarioEvento.duracaoMinutos
    );

    const casaFormatada = formatarNumeroCasa(numeroCasa);

    return [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Condominio Lixeira//PT-BR",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        `UID:lixeira-casa-${casaFormatada}-${inicio.getTime()}@condominio`,
        `DTSTART;TZID=America/Sao_Paulo:${formatarDataIcs(inicio)}`,
        `DTEND;TZID=America/Sao_Paulo:${formatarDataIcs(fim)}`,
        "SUMMARY:Abrir a lixeira do condomínio",
        `DESCRIPTION:Hoje é o dia da Casa ${casaFormatada} abrir a lixeira do condomínio.`,
        "BEGIN:VALARM",
        "TRIGGER:-PT30M",
        "ACTION:DISPLAY",
        "DESCRIPTION:Lembrete da lixeira",
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");
}

function adicionarAoCalendario(data, numeroCasa) {
    const conteudoIcs = gerarConteudoIcs(data, numeroCasa);

    const arquivo = new Blob(
        [conteudoIcs],
        { type: "text/calendar;charset=utf-8" }
    );

    const urlArquivo = URL.createObjectURL(arquivo);

    const link = document.createElement("a");

    link.href = urlArquivo;
    link.download =
        `lixeira-casa-${formatarNumeroCasa(numeroCasa)}.ics`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(function () {
        URL.revokeObjectURL(urlArquivo);
    }, 1000);
}