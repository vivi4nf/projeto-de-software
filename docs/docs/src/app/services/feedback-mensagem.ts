export interface DadosMensagemFeedback {
  modeloTexto: string;
  nomeAluno: string;
  nomeResponsavel: string;
  telefoneWa: string;
  observacao?: string;
}

export function montarMensagemFeedback(dados: DadosMensagemFeedback): string {
  let mensagem = dados.modeloTexto
    .replaceAll('{aluno}', dados.nomeAluno)
    .replaceAll('{responsavel}', dados.nomeResponsavel);

  if (dados.observacao && dados.observacao.trim().length > 0) {
    mensagem = `${mensagem} ${dados.observacao.trim()}`;
  }

  return mensagem;
}

export function gerarLinkWhatsApp(telefoneWa: string, mensagem: string): string {
  const digitos = telefoneWa.replace(/\D/g, '');
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}
```[cite: 6, 10, 18]
