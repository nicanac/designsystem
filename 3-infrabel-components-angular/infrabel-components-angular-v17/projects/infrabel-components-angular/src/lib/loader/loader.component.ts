import { Component, Input } from '@angular/core';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

@Component({
  selector: 'inf-loader',
  standalone: true,
  imports: [ProgressSpinnerModule, ProgressBarModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent {
  @Input() type: 'spinner' | 'spinner-small' | 'horizontal' | 'vertical';

  @Input() loadingText: string;
}

