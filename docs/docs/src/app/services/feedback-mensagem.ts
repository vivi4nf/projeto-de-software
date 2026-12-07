export interface DadosMensagemFeedback {
  modeloTexto: string;
  nomeAluno: string;
  nomeResponsavel: string;
  telefoneWa: string;
  observacao?: string;
}

export function montarMensagemFeedback(dados: DadosMensagemFeedback): string {
  if (!dados || typeof dados.modeloTexto !== 'string' ||
      typeof dados.nomeAluno !== 'string' ||
      typeof dados.nomeResponsavel !== 'string') {
    throw new TypeError('Dados da mensagem de feedback inválidos.');
  }

  let mensagem = dados.modeloTexto
    .replaceAll('{aluno}', dados.nomeAluno)
    .replaceAll('{responsavel}', dados.nomeResponsavel);

  if (dados.observacao && dados.observacao.trim().length > 0) {
    mensagem = `${mensagem} ${dados.observacao.trim()}`;
  }

  return mensagem;
}

export function gerarLinkWhatsApp(telefoneWa: string, mensagem: string): string {
  if (typeof telefoneWa !== 'string' || typeof mensagem !== 'string') {
    throw new TypeError('Telefone e mensagem devem ser textos.');
  }

  const digitos = telefoneWa.replace(/\D/g, '');
  if (!digitos) {
    throw new RangeError('Telefone deve conter pelo menos um dígito.');
  }

  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}
