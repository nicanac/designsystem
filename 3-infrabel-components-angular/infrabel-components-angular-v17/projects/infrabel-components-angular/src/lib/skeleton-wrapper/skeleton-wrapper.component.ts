import { Component, Input } from '@angular/core';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'inf-skeleton-wrapper',
  standalone: true,
  imports: [SkeletonModule],
  templateUrl: './skeleton-wrapper.component.html',
  styleUrl: './skeleton-wrapper.component.scss',
})
export class SkeletonWrapperComponent {

  @Input({required: true})
  loaded = false;

}
