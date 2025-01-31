import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';
import { TranslocoDirective } from '@jsverse/transloco';

/**
 * A component for displaying a custom 404 error page.
 *
 * @selector inf-404-page
 * @standalone true
 * @imports [RouterModule, Button, FallbackImageDirective, TranslocoDirective]
 * @templateUrl ./error-404-page.component.html
 * @styleUrl ./error-404-page.component.scss
 * @changeDetection OnPush
 */
@Component({
  selector: 'inf-404-page',
  standalone: true,
  imports: [RouterModule, Button, FallbackImageDirective, TranslocoDirective],
  templateUrl: './error-404-page.component.html',
  styleUrl: './error-404-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error404PageComponent {
  /**
   * The title for the error 404 page.
   * @defaultValue `infrabel.error.404.title`
   */
  @Input() title = 'infrabel.error.404.title';
  /**
   * The top image to be displayed on the error 404 page.
   * It should be a path to the image file.
   * @defaultValue `assets/images/error-images/404-clouds.svg`
   */
  @Input() imageTop = 'assets/images/error-images/404-clouds.svg';
  /**
   * The CSS class to be applied to the top image element in the error page.
   * * @defaultValue `clouds`
   */
  @Input() imageTopClass = 'clouds';
  /**
   * The bottom image to be displayed on the error 404 page.
   * It should be a path to the image file.
   * @defaultValue `assets/images/error-images/404-train.svg`
   */
  @Input() imageBottom = 'assets/images/error-images/404-train.svg';
  /**
   * The CSS class to be applied to the bottom image element in the error page.
   * * @defaultValue `train`
   */
  @Input() imageBottomClass = 'train';
  /**
   * The subtitle for the error 404 page.
   * @defaultValue `infrabel.error.404.subTitle`
   */
  @Input() subTitle = 'infrabel.error.404.subTitle';
  /**
   * The text for the error 404 page.
   * @defaultValue `infrabel.error.404.text`
   */
  @Input() text = 'infrabel.error.404.text';
  /**
   * Indicates whether the button should be shown or not.
   * @defaultValue `true`
   */
  @Input() showButton = true;
  /**
   * The text button for the error 404 page.
   * @defaultValue `infrabel.error.404.buttonText`
   */
  @Input() buttonText = 'infrabel.error.404.buttonText';
  /**
   * The link of the button for the error 404 page.
   * @defaultValue `/`
   */
  @Input() buttonLink = '/';
  /**
   * Default values for the error page properties.
   */
  defaultValues: ErrorDataModel = {
    showButton: true,
    title: 'infrabel.error.404.title',
    image: 'assets/images/error-images/500.svg',
    subTitle: 'infrabel.error.404.subTitle',
    text: 'infrabel.error.404.text',
    buttonText: 'infrabel.error.404.buttonText',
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
      this.imageTop = this.setValueIfNullOrUndefined('imageTop', val.imageTop);
      this.imageBottom = this.setValueIfNullOrUndefined(
        'imageBottom',
        val.imageBottom,
      );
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

