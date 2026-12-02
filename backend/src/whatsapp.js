const GRAPH_API_VERSION = process.env.WA_GRAPH_API_VERSION || "v23.0";

export async function enviarAvisoAcesso(nome, dataAcesso) {
    const apiKey = process.env.RESEND_API_KEY;
    const emailFrom = process.env.EMAIL_FROM;
    const destinatario = process.env.MARCOS_EMAIL;

    if (!apiKey || !emailFrom || !destinatario) {
        throw new Error("Configurações de e-mail não encontradas.");
    }

    const resposta = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            from: emailFrom,
            to: [destinatario],
            subject: "Início de treinamento - Integração de Segurança",
            text: `
Olá!

O colaborador ${nome} iniciou a Integração de Segurança.

Data e horário: ${dataAcesso}

Atenciosamente,
Sistema de Integração de Segurança
            `.trim()
        })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        console.error("Erro Resend:", dados);
        throw new Error("Não foi possível enviar a notificação por e-mail.");
    }

    console.log("E-mail de notificação enviado:", dados.id);

    return dados;
}
