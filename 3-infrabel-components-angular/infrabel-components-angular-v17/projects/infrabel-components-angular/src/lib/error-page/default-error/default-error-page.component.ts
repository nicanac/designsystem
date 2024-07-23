import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  selector: 'inf-default-page',
  standalone: true,
  imports: [TranslocoDirective, RouterModule, Button, FallbackImageDirective],
  templateUrl: './default-error-page.component.html',
  styleUrl: './default-error-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DefaultErrorPageComponent {
  // Define default values for error data properties
  defaultValues: ErrorDataModel = {
    showButton: true,
    title: 'infrabel.error.default.title',
    image: 'assets/images/error-images/500.svg',
    subTitle: 'infrabel.error.default.subTitle',
    text: 'infrabel.error.default.text',
    buttonText: 'infrabel.error.default.buttonText',
    buttonLink: '/',
  };

  // Input properties for error data
  @Input() title = 'infrabel.error.default.title';
  @Input() image = 'assets/images/error-images/500.svg';
  @Input() imageClass = 'server';
  @Input() subTitle = 'infrabel.error.default.subTitle';
  @Input() text = 'infrabel.error.default.text';
  @Input() showButton = true;
  @Input() buttonText = 'infrabel.error.default.buttonText';
  @Input() buttonLink = '/';

  /**
   * Setter for the error data input.
   * If a value is provided for a specific property, it will be used.
   * Otherwise, the default value will be used.
   *
   * @param val - Partial ErrorDataModel object containing new values for error data properties.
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

  // Private method to get default value for a specific property
  private getDefaultValue(property: keyof ErrorDataModel): any {
    return this.defaultValues[property];
  }

  // Private method to set value for a specific property, using default value if provided value is null or undefined
  private setValueIfNullOrUndefined(
    property: keyof ErrorDataModel,
    value: any,
  ): any {
    return value !== null && value !== undefined
      ? value
      : this.getDefaultValue(property);
  }
}