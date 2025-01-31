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
  /**
   * The title of the error page.
   * @defaultValue `infrabel.error.500.title`
   */
  @Input() title = 'infrabel.error.500.title';
  /**
   * The image to be displayed on the error page.
   * It should be a path to the image file.
   * @defaultValue `assets/images/error-images/500.svg`
   */
  @Input() image = 'assets/images/error-images/500.svg';
  /**
   * The CSS class to be applied to the image element in the error 401 page component.
   * @defaultValue `server`
   */
  @Input() imageClass = 'server';
  /**
   * The subtitle for the error page.
   * @defaultValue `infrabel.error.500.subTitle`
   */
  @Input() subTitle = 'infrabel.error.500.subTitle';
  /**
   * The text for the error page.
   * @defaultValue `infrabel.error.500.text`
   */
  @Input() text = 'infrabel.error.500.text';
  /**
   * Indicates whether the button should be shown or not.
   * @defaultValue `true`
   */
  @Input() showButton = true;
  /**
   * The text button for the error page.
   * @defaultValue `infrabel.error.500.buttonText`
   */
  @Input() buttonText = 'infrabel.error.500.buttonText';
  /**
   * The link of the button for the error page.
   * @defaultValue `/`
   */
  @Input() buttonLink = '/';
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

