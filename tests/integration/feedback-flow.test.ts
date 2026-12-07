import { describe, expect, it } from 'vitest';
import {
  gerarLinkWhatsApp,
  montarMensagemFeedback
} from '../../docs/docs/src/app/services/feedback-mensagem';
import {
  formatarTelefoneComDdi55,
  validarObservacao,
  validarTelefoneDdd
} from '../../docs/docs/src/app/services/src/app/validators/feedback-validacao';

describe('fluxo integrado do registro de feedback', () => {
  it('valida dados, monta a mensagem e gera o link fictício', () => {
    const telefoneDdd = '(83) 99999-9999';
    expect(validarTelefoneDdd(telefoneDdd)).toBe(true);
    expect(validarObservacao('Ótimo desempenho')).toBe(true);

    const telefoneComDdi = formatarTelefoneComDdi55(telefoneDdd);
    const mensagem = montarMensagemFeedback({
      modeloTexto: 'Olá {responsavel}, segue o feedback de {aluno}.',
      nomeAluno: 'Aluno Fictício',
      nomeResponsavel: 'Responsável Fictício',
      telefoneWa: telefoneDdd,
      observacao: 'Ótimo desempenho'
    });
    const link = gerarLinkWhatsApp(telefoneComDdi, mensagem);

    expect(link).toMatch(/^https:\/\/wa\.me\/5583999999999\?text=/);
  });

  it('interrompe o fluxo quando a observação excede o limite', () => {
    const observacao = 'x'.repeat(301);
    expect(validarObservacao(observacao)).toBe(false);
  });
});
