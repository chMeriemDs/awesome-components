import { animation, animate, style } from '@angular/animations';

export const flashAnimation = animation([
  animate('{{ time }}', style({
    'background-color': '{{ flashColor }}'
  })),
  animate('{{ time }}', style({
    'background-color': 'white'
  }))
]);