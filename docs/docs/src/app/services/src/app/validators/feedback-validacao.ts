export const LIMITE_OBSERVACAO = 300;

export function validarTelefoneDdd(telefone: string): boolean {
  const apenasDigitos = telefone.replace(/\D/g, '');
  return apenasDigitos.length === 10 || apenasDigitos.length === 11;
}

export function formatarTelefoneComDdi55(telefoneDdd: string): string {
  const apenasDigitos = telefoneDdd.replace(/\D/g, '');
  return `55${apenasDigitos}`;
}

export function validarObservacao(observacao?: string): boolean {
  if (!observacao) return true;
  return observacao.length <= LIMITE_OBSERVACAO;
}
```[cite: 10, 18, 20, 21]
