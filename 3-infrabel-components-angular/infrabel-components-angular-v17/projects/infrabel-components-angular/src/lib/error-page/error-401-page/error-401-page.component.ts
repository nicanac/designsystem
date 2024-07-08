import { TranslocoDirective } from '@jsverse/transloco';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';

@Component({
  selector: 'inf-401-page',
  standalone: true,
  imports: [TranslocoDirective, RouterModule, Button, FallbackImageDirective],
  templateUrl: './error-401-page.component.html',
  styleUrl: './error-401-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error401PageComponent {
  defaultValues: ErrorDataModel = {
    showButton: true,
    title: 'infrabel.error.401.title',
    image: 'assets/images/error-images/500.svg',
    subTitle: 'infrabel.error.401.subTitle',
    text: 'infrabel.error.401.text',
    buttonText: 'infrabel.error.401.buttonText',
    buttonLink: '/',
  };
  @Input() title = 'infrabel.error.401.title';
  @Input() image = 'assets/images/error-images/401.svg';
  @Input() imageClass = 'agent';
  @Input() subTitle = 'infrabel.error.401.subTitle';
  @Input() text = 'infrabel.error.401.text';
  @Input() showButton = true;
  @Input() buttonText = 'infrabel.error.401.buttonText';
  @Input() buttonLink = '/';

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

  private getDefaultValue(property: keyof ErrorDataModel): any {
    return this.defaultValues[property];
  }

  private setValueIfNullOrUndefined(
    property: keyof ErrorDataModel,
    value: any,
  ): any {
    return value !== null && value !== undefined
      ? value
      : this.getDefaultValue(property);
  }
}

