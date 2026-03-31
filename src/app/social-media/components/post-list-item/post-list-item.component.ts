import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-post-list-item',
  standalone: false,
  templateUrl: './post-list-item.component.html',
  styleUrl: './post-list-item.component.scss'
})
export class PostListItemComponent {

  @Input() post!: Post;
  @Output() postCommented = new EventEmitter<{ comment: string, postId: number }>();
  tempUser = {firstName:'Chebbi',lastName:'Meriem'};

  onNewComment(comment: string) {
    this.postCommented.emit({ comment, postId: this.post.id });
  }
}