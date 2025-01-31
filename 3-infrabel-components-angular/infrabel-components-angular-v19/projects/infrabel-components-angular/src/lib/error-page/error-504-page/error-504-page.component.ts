import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * A component for displaying a custom 504 error page.
 */
@Component({
  selector: 'inf-504-page',
  standalone: true,
  imports: [RouterModule, Button, FallbackImageDirective, TranslocoDirective],
  templateUrl: './error-504-page.component.html',
  styleUrl: './error-504-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error504PageComponent {
  /**
   * Input property for the error page title.
   * Defaults to 'infrabel.error.504.title'.
   */
  @Input() title = 'infrabel.error.504.title';

  /**
   * Input property for the error page image.
   * Defaults to 'assets/images/error-images/504.svg'.
   */
  @Input() image = 'assets/images/error-images/504.svg';

  /**
   * Input property for the error page image class.
   * Defaults to 'maintenance'.
   */
  @Input() imageClass = 'maintenance';

  /**
   * Input property for the error page subtitle.
   * Defaults to 'infrabel.error.504.subTitle'.
   */
  @Input() subTitle = 'infrabel.error.504.subTitle';

  /**
   * Input property for the error page text.
   * Defaults to 'infrabel.error.504.text'.
   */
  @Input() text = 'infrabel.error.504.text';

  /**
   * Input property for whether to show the error page button.
   * Defaults to true.
   */
  @Input() showButton = true;

  /**
   * Input property for the error page button text.
   * Defaults to 'infrabel.error.504.buttonText'.
   */
  @Input() buttonText = 'infrabel.error.504.buttonText';

  /**
   * Input property for the error page button link.
   * Defaults to '/'.
   */
  @Input() buttonLink = '/';

  /**
   * Sets the input data for the error page.
   * If a property in the input data is null or undefined, it will be replaced with the default value.
   *
   * @param val - The input data for the error page.
   */ /**
   * Default values for the error page properties.
   */
  defaultValues: ErrorDataModel = {
    showButton: true,
    title: 'infrabel.error.504.title',
    image: 'assets/images/error-images/500.svg',
    subTitle: 'infrabel.error.504.subTitle',
    text: 'infrabel.error.504.text',
    buttonText: 'infrabel.error.504.buttonText',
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
   * Gets the default value for a specific property.
   *
   * @param property - The property for which to get the default value.
   * @returns The default value for the property.
   */
  private getDefaultValue(property: keyof ErrorDataModel): any {
    return this.defaultValues[property];
  }

  /**
   * Sets a value for a specific property, replacing it with the default value if it is null or undefined.
   *
   * @param property - The property for which to set the value.
   * @param value - The value to set for the property.
   * @returns The value to set for the property, or the default value if it is null or undefined.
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

