import { FormControl } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import { ValidRucDirective, hasValidRucCheckDigit } from './ruc.validator';

describe('RUC check digit', () => {
  it('accepts RUCs whose check digit matches (módulo 11, SUNAT)', () => {
    for (const ruc of ['20123456786', '20643436435', '20111111112']) expect(hasValidRucCheckDigit(ruc)).toBe(true);
  });

  it('rejects wrong check digits and malformed values', () => {
    for (const ruc of ['20123456789', '43643436437', '2012345678', '2012345678a', '']) expect(hasValidRucCheckDigit(ruc)).toBe(false);
  });

  it('directive only reports rucCheckDigit for 11-digit values, leaving format errors to pattern', () => {
    const directive = new ValidRucDirective();
    expect(directive.validate(new FormControl('43643436437'))).toEqual({ rucCheckDigit: true });
    expect(directive.validate(new FormControl('20123456786'))).toBeNull();
    expect(directive.validate(new FormControl('123'))).toBeNull();
    expect(directive.validate(new FormControl(null))).toBeNull();
  });
});
