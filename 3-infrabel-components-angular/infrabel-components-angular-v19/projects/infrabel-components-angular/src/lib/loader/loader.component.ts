import { Component, Input } from '@angular/core';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

/**
 * Represents a loader component.
 * <example-url>https://tst-example.infrabel.be/designsystemng/loader</example-url>
 */
@Component({
  selector: 'inf-loader',
  standalone: true,
  imports: [ProgressSpinnerModule, ProgressBarModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss',
})
export class LoaderComponent {
  /**
   * The type of loader.
   * Possible values are 'spinner', 'spinner-small', 'horizontal', or 'vertical'.
   */
  @Input() type: 'spinner' | 'spinner-small' | 'spinner-xs' | 'horizontal' | 'vertical';

  /**
   * The text to display while loading.
   */
  @Input() loadingText: string;

  /**
   * The text to display when loaded.
   */
  @Input() loadedText: string;

  /**
   * Loaded state boolean.
   */
  @Input() isLoaded: boolean;
}
