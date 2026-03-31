import { Directive, ElementRef, Input, OnInit } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Directive({
  selector: '[appFormControlError]',
  standalone: false
})
export class FormControlErrorDirective implements OnInit {

  @Input() appFormControlError!: AbstractControl;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.appFormControlError.statusChanges.subscribe(() => {
      if (this.appFormControlError.invalid && this.appFormControlError.touched) {
        this.el.nativeElement.style.borderColor = 'red';
      } else {
        this.el.nativeElement.style.borderColor = '';
      }
    });
  }
}