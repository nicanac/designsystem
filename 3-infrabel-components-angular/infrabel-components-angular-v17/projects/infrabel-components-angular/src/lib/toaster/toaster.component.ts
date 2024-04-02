
import { AsyncPipe, CommonModule, JsonPipe } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostListener,
  ViewChild
} from '@angular/core';
import { Message, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { Toast, ToastModule } from 'primeng/toast';
import {
  ToastService,
  durationMS,
} from './toast.service';

export enum ToastType {
  Info,
  Error,
  Warning,
  success
}

@Component({
  selector: 'inf-toaster',
  standalone: true,
  imports: [ToastModule, ButtonModule, JsonPipe, AsyncPipe, CommonModule],
  providers: [MessageService, ToastService],
  templateUrl: './toaster.component.html',
  styleUrl: './toaster.component.css'
})
export class ToasterComponent {
  @ViewChild('myToast') myToast!: Toast;

  public readonly durationMS = durationMS;
  public elementTimes$ = this._toastService.elements$;

  constructor(
    private readonly _messageService: MessageService,
    private readonly _elementRef: ElementRef,
    private readonly _toastService: ToastService
  ) { }

  @HostListener('touchstart', ['$event'])
  
  @HostListener('touchend', ['$event'])
  @HostListener('touchcancel', ['$event'])
  handleTouch(event) {
    console.log('touch event:',event);
  }


  public showToast(type: ToastType, title: string, text: string, link?: string): void {
    const id = Math.random();
    this._toastService.registerToast(id);
    this._messageService.add({
      severity: type.toString(),
      summary: title,
      detail: text,
      data: link,
      id,
      life: this.durationMS,
    });
  }
  public delayToasts(messageid: number): void {
    const messages: Message[] | null | undefined = this.myToast.messages;
    if (messages !== null && messages !== undefined) {
      this._toastService.pauseToasts(messages);
      this._elementRef.nativeElement.querySelectorAll(
        'p-toastitem > div:not([id="' + messageid + '"])'
      ).forEach((el: any) => {
        el.dispatchEvent(new MouseEvent('mouseenter'));
      });
    }
  }
  public closeToast(message: Message): void {
    
    if (message) {
      message.life = -1;
      message.sticky = false;
      this._toastService.clearToast(message);
      const toastItem = this._elementRef.nativeElement.querySelector(
        'p-toastitem > div[id="' + message.id + '"]'
      );
      toastItem?.dispatchEvent(new MouseEvent('mouseleave'));
    }

  }
  public resumeToasts(messageid: number): void {
    console.log('resuming toastas:');
    const msg: Message[] | null | undefined = this.myToast.messages;
    if (msg !== null && msg !== undefined) {
      this._toastService.resumeToasts(msg);
    }
    this._elementRef.nativeElement
      .querySelectorAll('p-toastitem > div:not([id="' + messageid + '"])')
      .forEach((el: any) => el.dispatchEvent(new MouseEvent('mouseleave')));

  }



}
