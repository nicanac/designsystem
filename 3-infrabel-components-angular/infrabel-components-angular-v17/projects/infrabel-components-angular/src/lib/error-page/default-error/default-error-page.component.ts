import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';


@Component({
  selector: 'inf-default-page',
  standalone: true,
  imports: [
    RouterModule, ButtonModule, FallbackImageDirective
  ],
  templateUrl: './default-error-page.component.html',
  styleUrl: './default-error-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DefaultErrorPageComponent {
  @Input() title: string = "Sorry, something went wrong";
  @Input() image: string = "assets/images/error-images/500.svg";
  @Input() subTitle: string = "Error";
  @Input() text: string = "";
  @Input() showButton: boolean = true;
  @Input() buttonText: string = "Go to homepage";
  @Input() buttonLink: string = "/";

  @Input('data') set _data(val: ErrorDataModel) {
    if (val) {
      this.title = val.title;
      this.image = val.image;
      this.subTitle = val.subTitle;
      this.text = val.text;
      this.showButton = val.showButton;
      this.buttonText = val.buttonText;
      this.buttonLink = val.buttonLink;
    }
  }
}

