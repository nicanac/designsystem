import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Button } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'inf-500-page',
  standalone: true,
  imports: [RouterModule, Button, FallbackImageDirective, TranslateModule],
  templateUrl: './error-500-page.component.html',
  styleUrl: './error-500-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error500PageComponent {
  defaultValues: ErrorDataModel = {
    showButton: true,
    title: 'infrabel.error.500.title',
    image: 'assets/images/error-images/500.svg',
    subTitle: 'infrabel.error.500.subTitle',
    text: 'infrabel.error.500.text',
    buttonText: 'infrabel.error.500.buttonText',
    buttonLink: '/',
  };
  @Input() title: string = 'infrabel.error.500.title';
  @Input() image: string = 'assets/images/error-images/500.svg';
  @Input() imageClass = 'server';
  @Input() subTitle: string = 'infrabel.error.500.subTitle';
  @Input() text: string = 'infrabel.error.500.text';
  @Input() showButton: boolean = true;
  @Input() buttonText: string = 'infrabel.error.500.buttonText';
  @Input() buttonLink: string = '/';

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

