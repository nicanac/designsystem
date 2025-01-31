import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * Represents the Default Error Page Component.
 */
@Component({
  selector: 'inf-default-page',
  standalone: true,
  imports: [TranslocoDirective, RouterModule, Button, FallbackImageDirective],
  templateUrl: './default-error-page.component.html',
  styleUrl: './default-error-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DefaultErrorPageComponent {
  /**
   * Input property for the error title.
   * @defaultValue `infrabel.error.default.title`
   */
  @Input() title = 'infrabel.error.default.title';

  /**
   * Input property for the error image.
   * @defaultValue `assets/images/error-images/500.svg`
   */
  @Input() image = 'assets/images/error-images/500.svg';

  /**
   * Input property for the error image class.
   * @defaultValue `server`
   */
  @Input() imageClass = 'server';

  /**
   * Input property for the error subtitle.
   * @defaultValue `infrabel.error.default.subTitle`
   */
  @Input() subTitle = 'infrabel.error.default.subTitle';

  /**
   * Input property for the error text.
   * @defaultValue `infrabel.error.default.text`
   */
  @Input() text = 'infrabel.error.default.text';

  /**
   * Input property for showing the error button.
   * @defaultValue `true`
   */
  @Input() showButton = true;

  /**
   * Input property for the error button text.
   * @defaultValue `infrabel.error.default.buttonText`
   */
  @Input() buttonText = 'infrabel.error.default.buttonText';

  /**
   * Input property for the error button link.
   * @defaultValue `/`
   */
  @Input() buttonLink = '/';
  /**
   * Define default values for error data properties.
   */
  defaultValues: ErrorDataModel = {
    showButton: true,
    title: 'infrabel.error.default.title',
    image: 'assets/images/error-images/500.svg',
    subTitle: 'infrabel.error.default.subTitle',
    text: 'infrabel.error.default.text',
    buttonText: 'infrabel.error.default.buttonText',
    buttonLink: '/',
  };

  /**
   * Represents partial error data model.
   */
  private _data: Partial<ErrorDataModel>;

  /**
   * Gets the data for the error-500-page component.
   * @returns The data for the error-500-page component.
   */
  get data() {
    return this._data;
  }

  /**
   * Setter for the error data input.
   * If a value is provided for a specific property, it will be used.
   * Otherwise, the default value will be used.
   *
   * @param val - Partial ErrorDataModel object containing new values for error data properties.
   */
  @Input() set data(val: Partial<ErrorDataModel>) {
    this._data = val;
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

  /**
   * Private method to get the default value for a specific property.
   *
   * @param property - The property for which to get the default value.
   * @returns The default value for the specified property.
   */
  private getDefaultValue(property: keyof ErrorDataModel): any {
    return this.defaultValues[property];
  }

  /**
   * Private method to set the value for a specific property, using the default value if the provided value is null or undefined.
   *
   * @param property - The property for which to set the value.
   * @param value - The value to set for the specified property.
   * @returns The value to be set for the specified property.
   */
  private setValueIfNullOrUndefined(
    property: keyof ErrorDataModel,
    value: any,
  ): any {
    return value !== null && value !== undefined
      ? value
      : this.getDefaultValue(property);
  }
}

