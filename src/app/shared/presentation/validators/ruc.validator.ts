import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

const WEIGHTS = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];

/** Dígito verificador del RUC (módulo 11, SUNAT). Misma regla que RucValidator del backend. */
export function hasValidRucCheckDigit(ruc: string): boolean {
  if (!/^[0-9]{11}$/.test(ruc)) return false;
  const sum = WEIGHTS.reduce((total, weight, i) => total + Number(ruc[i]) * weight, 0);
  let check = 11 - (sum % 11);
  if (check === 10) check = 0;
  else if (check === 11) check = 1;
  return check === Number(ruc[10]);
}

/** Marca `rucCheckDigit` cuando hay 11 dígitos pero el verificador no cuadra; el formato lo valida `pattern`. */
@Directive({
  selector: '[appValidRuc]',
  standalone: true,
  providers: [{ provide: NG_VALIDATORS, useExisting: ValidRucDirective, multi: true }],
})
export class ValidRucDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const value = String(control.value ?? '');
    if (!/^[0-9]{11}$/.test(value)) return null;
    return hasValidRucCheckDigit(value) ? null : { rucCheckDigit: true };
  }
}
