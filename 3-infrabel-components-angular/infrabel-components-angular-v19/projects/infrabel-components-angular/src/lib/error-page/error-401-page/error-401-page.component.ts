import { TranslocoDirective } from '@jsverse/transloco';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';
/**
 * A component for displaying a custom 401 error page.
 *
 * @selector inf-401-page
 * @standalone true
 * @imports [TranslocoDirective, RouterModule, Button, FallbackImageDirective]
 * @templateUrl ./error-401-page.component.html
 * @styleUrl ./error-401-page.component.scss
 * @changeDetection OnPush
 */
@Component({
  selector: 'inf-401-page',
  standalone: true,
  imports: [TranslocoDirective, RouterModule, Button, FallbackImageDirective],
  templateUrl: './error-401-page.component.html',
  styleUrl: './error-401-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error401PageComponent {
  /**
   * The title of the error page.
   * @defaultValue `infrabel.error.401.title`
   */
  @Input() title = 'infrabel.error.401.title';
  /**
   * The image to be displayed on the error 401 page.
   * It should be a path to the image file.
   * @defaultValue `assets/images/error-images/401.svg`
   */
  @Input() image = 'assets/images/error-images/401.svg';
  /**
   * The CSS class to be applied to the image element in the error 401 page component.
   * @defaultValue `agent`
   */
  @Input() imageClass = 'agent';
  /**
   * The subtitle for the error 401 page.
   * @defaultValue `infrabel.error.401.subTitle`
   */
  @Input() subTitle = 'infrabel.error.401.subTitle';
  /**
   * The text for the error 401 page.
   * @defaultValue `infrabel.error.401.text`
   */
  @Input() text = 'infrabel.error.401.text';
  /**
   * Indicates whether the button should be shown or not.
   * @defaultValue `true`
   */
  @Input() showButton = true;
  /**
   * The text button for the error 401 page.
   * @defaultValue `infrabel.error.401.buttonText`
   */
  @Input() buttonText = 'infrabel.error.401.buttonText';
  /**
   * The link of the button for the error 401 page.
   * @defaultValue `/`
   */
  @Input() buttonLink = '/';
  /**
   * Default values for the error page properties.
   */
  defaultValues: ErrorDataModel = {
    showButton: true,
    title: 'infrabel.error.401.title',
    image: 'assets/images/error-images/500.svg',
    subTitle: 'infrabel.error.401.subTitle',
    text: 'infrabel.error.401.text',
    buttonText: 'infrabel.error.401.buttonText',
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
   * Retrieves the default value for a specific property in the ErrorDataModel.
   *
   * @param property - The property for which the default value is required.
   * @returns The default value for the specified property.
   */
  private getDefaultValue(property: keyof ErrorDataModel): any {
    return this.defaultValues[property];
  }

  /**
   * Sets a new value for a specific property, or uses the default value if the new value is null or undefined.
   *
   * @param property - The property to be updated.
   * @param value - The new value for the property.
   * @returns The updated value for the property, or the default value if the new value is null or undefined.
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

