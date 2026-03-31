import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {

  static validPassword(): ValidatorFn {
    return (ctrl: AbstractControl): ValidationErrors | null => {
      const value: string = ctrl.value;

      if (!value) {
        return null;
      }

      // Au moins une majuscule
      const hasUpperCase = /[A-Z]/.test(value);
      // Au moins un chiffre
      const hasNumber = /[0-9]/.test(value);
      // Au moins un caractère spécial
      const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);

      const isValid = hasUpperCase && hasNumber && hasSpecialChar;

      return isValid ? null : { validPassword: true };
    };
  }
}