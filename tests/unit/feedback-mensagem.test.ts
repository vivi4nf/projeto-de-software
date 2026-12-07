import { describe, expect, it } from 'vitest';
import {
  gerarLinkWhatsApp,
  montarMensagemFeedback
} from '../../docs/docs/src/app/services/feedback-mensagem';

describe('montarMensagemFeedback', () => {
  it('substitui {aluno} e {responsavel}', () => {
    const mensagem = montarMensagemFeedback({
      modeloTexto: 'Olá {responsavel}, informe sobre {aluno}.',
      nomeAluno: 'Aluno Fictício',
      nomeResponsavel: 'Responsável Fictício',
      telefoneWa: '11999999999'
    });

    expect(mensagem).toBe(
      'Olá Responsável Fictício, informe sobre Aluno Fictício.'
    );
  });

  it('inclui uma observação preenchida', () => {
    const mensagem = montarMensagemFeedback({
      modeloTexto: 'Feedback para {aluno}',
      nomeAluno: 'Ana',
      nomeResponsavel: 'Bia',
      telefoneWa: '11999999999',
      observacao: 'Excelente progresso'
    });

    expect(mensagem).toBe('Feedback para Ana Excelente progresso');
  });

  it('não inclui observação vazia', () => {
    expect(montarMensagemFeedback({
      modeloTexto: 'Feedback para {aluno}',
      nomeAluno: 'Ana',
      nomeResponsavel: 'Bia',
      telefoneWa: '11999999999',
      observacao: '   '
    })).toBe('Feedback para Ana');
  });

  it('rejeita dados incompletos', () => {
    expect(() => montarMensagemFeedback({
      modeloTexto: '',
      nomeAluno: null as unknown as string,
      nomeResponsavel: 'Bia',
      telefoneWa: '11999999999'
    })).toThrow(TypeError);
  });
});

describe('gerarLinkWhatsApp', () => {
  it('remove caracteres não numéricos e gera o link wa.me', () => {
    expect(
      gerarLinkWhatsApp('(11) 99999-9999', 'Olá')
    ).toBe('https://wa.me/11999999999?text=Ol%C3%A1');
  });

  it('codifica corretamente a mensagem na URL', () => {
    expect(
      gerarLinkWhatsApp('11999999999', 'Olá & até logo!')
    ).toBe(
      'https://wa.me/11999999999?text=Ol%C3%A1%20%26%20at%C3%A9%20logo!'
    );
  });

  it('rejeita telefone sem dígitos e tipos inesperados', () => {
    expect(() => gerarLinkWhatsApp('sem telefone', 'Olá')).toThrow(RangeError);
    expect(() => gerarLinkWhatsApp(null as unknown as string, 'Olá')).toThrow(TypeError);
  });
});
