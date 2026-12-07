export const LIMITE_OBSERVACAO = 300;

export function validarTelefoneDdd(telefone: string): boolean {
  if (typeof telefone !== 'string') return false;
  const apenasDigitos = telefone.replace(/\D/g, '');
  return apenasDigitos.length === 10 || apenasDigitos.length === 11;
}

export function formatarTelefoneComDdi55(telefoneDdd: string): string {
  if (typeof telefoneDdd !== 'string') {
    throw new TypeError('Telefone deve ser um texto.');
  }

  const apenasDigitos = telefoneDdd.replace(/\D/g, '');
  if (apenasDigitos.length !== 10 && apenasDigitos.length !== 11) {
    throw new RangeError('Informe um telefone com DDD válido.');
  }

  return `55${apenasDigitos}`;
}

export function validarObservacao(observacao?: string): boolean {
  if (!observacao) return true;
  return observacao.length <= LIMITE_OBSERVACAO;
}
