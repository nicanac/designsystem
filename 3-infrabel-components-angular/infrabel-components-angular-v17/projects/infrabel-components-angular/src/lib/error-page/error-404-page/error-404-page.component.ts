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
   * Input properties for the error page.
   *
   * @default 'infrabel.error.404.title'
   */
  @Input() title = 'infrabel.error.404.title';
  @Input() imageTop = 'assets/images/error-images/404-clouds.svg';
  @Input() imageTopClass = 'clouds';
  @Input() imageBottom = 'assets/images/error-images/404-train.svg';
  @Input() imageBottomClass = 'train';
  @Input() subTitle = 'infrabel.error.404.subTitle';
  @Input() text = 'infrabel.error.404.text';
  @Input() showButton = true;
  @Input() buttonText = 'infrabel.error.404.buttonText';
  @Input() buttonLink = '/';

  /**
   * Input property for setting the error page data.
   *
   * If the value is not null or undefined, it updates the corresponding properties.
   */
  @Input('data') set _data(val: Partial<ErrorDataModel>) {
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