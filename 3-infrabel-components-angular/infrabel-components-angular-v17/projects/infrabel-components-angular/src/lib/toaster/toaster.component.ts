import { AsyncPipe, CommonModule, JsonPipe } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
  HostListener,
import { Message, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { Toast, ToastModule } from 'primeng/toast';
import { ProgressBarComponent } from '../progress-bar/progress-bar.component';
import { ToastService, durationMS } from './toast.service';
import { ToastType } from './toast.types';

@Component({
  selector: 'inf-toaster',
  standalone: true,
  imports: [
    ToastModule,
    ButtonModule,
    JsonPipe,
    AsyncPipe,
    CommonModule,
    ProgressBarComponent,
    ProgressBarModule,
  ],
  providers: [MessageService, ToastService],
  templateUrl: './toaster.component.html',
  styleUrl: './toaster.component.scss',
})
export class ToasterComponent {
  @ViewChild(Toast) toastTemplate!: Toast;

  public progressCircleRadius = 17;
  public progressCircleCircumference = Math.PI * 2 * this.progressCircleRadius;

  public readonly durationMS = durationMS;
  public elementTimes$ = this._toastService.elements$;

  constructor(
    private readonly _elementRef: ElementRef,
    private readonly _toastService: ToastService,
  ) {}

  @HostListener('touchstart', ['$event'])
  
  @HostListener('touchend', ['$event'])
  @HostListener('touchcancel', ['$event'])
  handleTouch(event) {
    console.log('touch event:',event);
  }


  public showToast(
    type: ToastType,
    title: string,
    text: string,
    link?: string,
  ): void {
    this._toastService.registerToast(type, title, text, link);
  }
  public delayToasts(messageid: number): void {
    const messages: Message[] | null | undefined = this.toastTemplate.messages;
    if (messages !== null && messages !== undefined) {
      this._toastService.pauseToasts(messages);
      this._elementRef.nativeElement
        .querySelectorAll('p-toastitem > div:not([id="' + messageid + '"])')
        .forEach((el: any) => {
          el.dispatchEvent(new MouseEvent('mouseenter'));
        });
    }
  }
  public closeToast(message: Message): void {
    if (message) {
      this._toastService.clearToast(message);
      const toastItem = this._elementRef.nativeElement.querySelector(
        'p-toastitem > div[id="' + message.id + '"]',
      );
      toastItem?.dispatchEvent(new MouseEvent('mouseleave'));
    }
  }
  public resumeToasts(messageid: number): void {
    const msg: Message[] | null | undefined = this.toastTemplate.messages;
    if (msg !== null && msg !== undefined) {
      this._toastService.resumeToasts(msg);
    }
    this._elementRef.nativeElement
      .querySelectorAll('p-toastitem > div:not([id="' + messageid + '"])')
      .forEach((el: any) => el.dispatchEvent(new MouseEvent('mouseleave')));
  }
}

