import { Component } from '@angular/core';
import { Button } from 'primeng/button';
import { DemoPageTitleComponent } from '../../demo-page-title/demo-page-title.component';
import { AvatarModule } from 'primeng/avatar';
import { DemoPageSourceComponent } from 'src/app/demo-page-source-component/demo-page-source.component';
/**
 * Displays avatars from different size and different content based on attribute. Example usage:
 *
 * @example
 * <p-avatar
 *  image="assets/images/avatar-picture.png"
 *  shape="circle">
 * </p-avatar>
 * <p-avatar
 *  label="AR"
 *  shape="circle"
 *  size="xlarge>
 * </p-avatar
 * <p-avatar
 *  icon="fa fa-user"
 *  shape="circle"
 *  size="xlarge>
 * </p-avatar>
 */

@Component({
  selector: 'avatar',
  standalone: true,
  imports: [Button, DemoPageTitleComponent, AvatarModule, DemoPageSourceComponent],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss',
})
export class AvatarComponent {}

