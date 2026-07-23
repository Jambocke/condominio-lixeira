function adicionarMinutos(data, minutos) {
    const novaData = new Date(data);
    novaData.setMinutes(novaData.getMinutes() + minutos);

    return novaData;
}

function formatarDataGoogle(data) {
    const ano = data.getFullYear();
    const mes = String(data.getMonth() + 1).padStart(2, "0");
    const dia = String(data.getDate()).padStart(2, "0");
    const hora = String(data.getHours()).padStart(2, "0");
    const minuto = String(data.getMinutes()).padStart(2, "0");

    return `${ano}${mes}${dia}T${hora}${minuto}00`;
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

function gerarLinkGoogleAgenda(data, numeroCasa) {
    const inicio = aplicarHorarioEvento(data);

    const fim = adicionarMinutos(
        inicio,
        CONFIG.horarioEvento.duracaoMinutos
    );

    const titulo = "🗑️ Abrir a lixeira do condomínio";

    const detalhes =
        `Hoje é o dia da Casa ${formatarNumeroCasa(numeroCasa)} ` +
        "abrir a lixeira do condomínio.";

    const parametros = new URLSearchParams({
        action: "TEMPLATE",
        text: titulo,
        dates: `${formatarDataGoogle(inicio)}/${formatarDataGoogle(fim)}`,
        details: detalhes,
        ctz: "America/Sao_Paulo"
    });

    return `https://calendar.google.com/calendar/render?${parametros.toString()}`;
}