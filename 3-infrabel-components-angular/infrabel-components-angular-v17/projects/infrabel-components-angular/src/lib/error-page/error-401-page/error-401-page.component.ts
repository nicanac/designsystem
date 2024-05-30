import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { ErrorDataModel, FallbackImageDirective } from '../../../public-api';


@Component({
  selector: 'inf-401-page',
  standalone: true,
  imports: [RouterModule, ButtonModule, FallbackImageDirective],
  templateUrl: './error-401-page.component.html',
  styleUrl: './error-401-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error401PageComponent {
  @Input() title: string = "Anonymous user";
  @Input() image: string = "assets/images/error-images/401.svg";
  @Input() subTitle: string = "Error 401";
  @Input() text: string = "We have no way of knowing who you are! We have to run a new verification.Try login again";
  @Input() showButton: boolean = true;
  @Input() buttonText: string = "Try login again";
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

