function doPost(e) {
  try {
    // Converte o JSON enviado pelo HTML
    const dados = JSON.parse(e.postData.contents);
    const membros = dados.membros;

    // Validação
    if (typeof membros !== "number" || membros < 0) {
      return resposta({ erro: "Número inválido." });
    }

    // Lógica de cálculo (exemplo)
    const TOTAL = 12;
    const restante = TOTAL - membros;

    if (restante < 0) {
      return resposta({ erro: "Quantidade maior que o total permitido." });
    }

    // 🔵 AQUI é onde grava na planilha
    const ss = SpreadsheetApp.openById("ID_DA_SUA_PLANILHA");
    const aba = ss.getSheetByName("NOME_DA_ABA");

    // Grava uma nova linha com os dados
    aba.appendRow([
      new Date(),   // Data/hora
      membros,      // Valor recebido do HTML
      restante      // Resultado calculado
    ]);

    // Retorna o JSON para o HTML
    return resposta({ restante });

  } catch (erro) {
    return resposta({ erro: "Erro interno no servidor." });
  }
}

// Função auxiliar para padronizar respostas JSON
function resposta(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}