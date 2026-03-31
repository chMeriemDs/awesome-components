import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { CommentsComponent } from './components/comments/comments.component';
import { MaterialModule } from './material.module';
import { MatListModule } from '@angular/material/list';
import { ReactiveFormsModule} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { ShortenPipe } from './pipes/shorten.pipe'; 
import { UsernamePipe } from './pipes/username.pipe';
import { TimeAgoPipe } from './pipes/time-ago.pipe';
import { HighlightDirective } from './directives/highlight.directive';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormControlErrorDirective } from './directives/form-control-error.directive';

@NgModule({
  declarations: [
    CommentsComponent,
    FormControlErrorDirective,
    HighlightDirective 
    
  ],
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MaterialModule,
    MatListModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatIconModule,
     ShortenPipe,
     UsernamePipe,
     TimeAgoPipe,
     MatProgressSpinnerModule
  ],
  exports: [
    CommonModule, 
    RouterModule,
    MatToolbarModule,
    MatCardModule,
    CommentsComponent,
    MaterialModule,
    MatListModule,
    ReactiveFormsModule,
    MatFormFieldModule,
     MatIconModule,
     ShortenPipe,
     UsernamePipe,
      TimeAgoPipe,
      HighlightDirective,
      MatProgressSpinnerModule,
       FormControlErrorDirective 

  ]
})
export class SharedModule { }