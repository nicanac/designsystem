
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';

@Component({
  selector: 'inf-504-page',
  standalone: true,
  imports: [
    RouterModule, ButtonModule, FallbackImageDirective
  ],
  templateUrl: './error-504-page.component.html',
  styleUrl: './error-504-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error504PageComponent {
  @Input() title: string = "Server is not responding";
  @Input() image: string = "assets/images/error-images/504.svg";
  @Input() subTitle: string = "Error 504";
  @Input() text: string = "We're experiencing an internal server problem. Please try again later.";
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

