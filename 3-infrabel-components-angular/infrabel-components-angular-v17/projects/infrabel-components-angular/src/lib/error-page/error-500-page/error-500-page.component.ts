import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * Error500PageComponent is a standalone Angular component that displays a customizable error page with an image, title, subtitle, text, and an optional button.
 * It uses the provided inputs to customize the error page content and behavior.
 */
@Component({
  selector: 'inf-500-page',
  standalone: true,
  imports: [RouterModule, Button, FallbackImageDirective, TranslocoDirective],
  templateUrl: './error-500-page.component.html',
  styleUrl: './error-500-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error500PageComponent {
  // Default values for the error page properties
  defaultValues: ErrorDataModel = {
    showButton: true,
    title: 'infrabel.error.500.title',
    image: 'assets/images/error-images/500.svg',
    subTitle: 'infrabel.error.500.subTitle',
    text: 'infrabel.error.500.text',
    buttonText: 'infrabel.error.500.buttonText',
    buttonLink: '/',
  };

  // Input properties for customizing the error page content
  @Input() title = 'infrabel.error.500.title';
  @Input() image = 'assets/images/error-images/500.svg';
  @Input() imageClass = 'server';
  @Input() subTitle = 'infrabel.error.500.subTitle';
  @Input() text = 'infrabel.error.500.text';
  @Input() showButton = true;
  @Input() buttonText = 'infrabel.error.500.buttonText';
  @Input() buttonLink = '/';

  /**
   * Setter for the `data` input property.
   * It updates the error page properties based on the provided `val` object.
   * If a property in `val` is null or undefined, it falls back to the default value.
   *
   * @param val - Partial object containing new values for the error page properties.
   */
  @Input('data') set _data(val: Partial<ErrorDataModel>) {
    if (val) {
      this.title = this.setValueIfNullOrUndefined('title', val.title);
      this.image = this.setValueIfNullOrUndefined('image', val.image);
      this.subTitle = this.setValueIfNullOrUndefined('subTitle', val.subTitle);
      this.text = this.setValueIfNullOrUndefined('text', val.text);
      this.showButton = this.setValueIfNullOrUndefined(
        'showButton',
        val.showButton,
      );
      this.buttonText = this.setValueIfNullOrUndefined(
        'buttonText',
        val.buttonText,
      );
      this.buttonLink = this.setValueIfNullOrUndefined(
        'buttonLink',
        val.buttonLink,
      );
    }
  }

  // Private method to get the default value for a specific property
  private getDefaultValue(property: keyof ErrorDataModel): any {
    return this.defaultValues[property];
  }

  // Private method to set a property value, falling back to the default value if it's null or undefined
  private setValueIfNullOrUndefined(
    property: keyof ErrorDataModel,
    value: any,
  ): any {
    return value !== null && value !== undefined
      ? value
      : this.getDefaultValue(property);
  }
}