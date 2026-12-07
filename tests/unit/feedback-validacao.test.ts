import { describe, expect, it } from 'vitest';
import {
  LIMITE_OBSERVACAO,
  formatarTelefoneComDdi55,
  validarObservacao,
  validarTelefoneDdd
} from '../../docs/docs/src/app/services/src/app/validators/feedback-validacao';

describe('validações de feedback', () => {
  it('aceita telefone com 10 dígitos', () => {
    expect(validarTelefoneDdd('(83) 3333-4444')).toBe(true);
  });

  it('aceita telefone com 11 dígitos', () => {
    expect(validarTelefoneDdd('(83) 99999-9999')).toBe(true);
  });

  it('rejeita telefone inválido', () => {
    expect(validarTelefoneDdd('123')).toBe(false);
    expect(validarTelefoneDdd('')).toBe(false);
  });

  it('rejeita entrada inesperada', () => {
    expect(validarTelefoneDdd(null as unknown as string)).toBe(false);
  });

  it('formata telefone válido com DDI 55', () => {
    expect(formatarTelefoneComDdi55('(83) 99999-9999')).toBe('5583999999999');
  });

  it('gera erro ao formatar telefone inválido', () => {
    expect(() => formatarTelefoneComDdi55('123')).toThrow(RangeError);
  });

  it('gera erro para entrada inesperada ao formatar', () => {
    expect(() => formatarTelefoneComDdi55(null as unknown as string)).toThrow(TypeError);
  });

  it('aceita observação com até 300 caracteres', () => {
    expect(validarObservacao()).toBe(true);
    expect(validarObservacao('x'.repeat(LIMITE_OBSERVACAO))).toBe(true);
  });

  it('rejeita observação acima de 300 caracteres', () => {
    expect(validarObservacao('x'.repeat(LIMITE_OBSERVACAO + 1))).toBe(false);
  });
});
