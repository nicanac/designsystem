import { ComponentFixture, TestBed } from '@angular/core/testing';

import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule, Routes } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Toast } from 'primeng/toast';
import { LinkComponent } from '../link/link.component';
import { ToastComponent } from './toast.component';
import { ToastSeverity } from './toast.severity';
import { getTranslocoModule } from '../test-utils';

describe('ToasterComponent', () => {
  let component: ToastComponent;
  let fixture: ComponentFixture<ToastComponent>;
  let messageService: MessageService;

  beforeEach(async () => {
    const routes: Routes = [
      {
        path: 'dummy',
        title: 'Dummy',
        redirectTo: 'fake-url',
      },
    ];

    await TestBed.configureTestingModule({
      imports: [
        LinkComponent,
        getTranslocoModule(),
        RouterModule.forRoot(routes),
      ],
    }).compileComponents();
    await TestBed.configureTestingModule({
      imports: [
        ToastComponent,
        NoopAnimationsModule,
        LinkComponent,
        getTranslocoModule(),
        RouterModule.forRoot(routes),
      ],
      providers: [MessageService],
    }).compileComponents();
    messageService = TestBed.inject(MessageService);
    fixture = TestBed.createComponent(ToastComponent);
    fixture.detectChanges();
    component = fixture.componentInstance;
  });

  const fqs = (selector: string) =>
    fixture.nativeElement.querySelector(selector);

  it('should  create', () => {
    expect(component).toBeTruthy();
  });
  it('should display an error  typed toast with the correct content', () => {
    const title = 'dummyTitle';
    const icon = 'dummyIcon';
    const text = 'dummyText';
    const link = 'dummyLink';
    component.showToast(ToastSeverity.ERROR, title, icon, text, link);
    fixture.detectChanges();
    const toastItemElement: HTMLElement = fqs('.p-toast-message');

    expect(toastItemElement).not.toBeNull();
    expect(toastItemElement.classList).toContain(
      'p-toast-message-' + ToastSeverity.ERROR,
    );
  });
  it('should display a warning typed toast with the correct content', () => {
    const title = 'dummyTitle';
    const icon = 'dummyIcon';
    const text = 'dummyText';
    const link = 'dummyLink';
    component.showToast(ToastSeverity.WARNING, title, icon, text, link);
    fixture.detectChanges();
    const toastItemElement: HTMLElement = fqs('.p-toast-message');
    expect(toastItemElement).not.toBeNull();
    expect(toastItemElement.classList).toContain(
      'p-toast-message-' + ToastSeverity.WARNING,
    );
  });
  it('should display a warning typed toast with the correct content', () => {
    const title = 'dummyTitle';
    const icon = 'dummyIcon';
    const text = 'dummyText';
    const link = 'dummyLink';
    component.showToast(ToastSeverity.INFO, title, icon, text, link);
    fixture.detectChanges();
    const toastItemElement: HTMLElement = fqs('.p-toast-message');
    expect(toastItemElement).not.toBeNull();
    expect(toastItemElement.classList).toContain(
      'p-toast-message-' + ToastSeverity.INFO,
    );
  });
  it('should display a warning typed toast with the correct content', () => {
    const title = 'dummyTitle';
    const icon = 'dummyIcon';
    const text = 'dummyText';
    const link = 'dummyLink';
    component.showToast(ToastSeverity.SUCCESS, title, icon, text, link);
    fixture.detectChanges();
    const toastItemElement: HTMLElement = fqs('.p-toast-message');
    expect(toastItemElement).not.toBeNull();
    expect(toastItemElement.classList).toContain(
      'p-toast-message-' + ToastSeverity.SUCCESS,
    );
  });
  it('should display multiple toasts simultaneously', () => {
    const title = 'dummyTitle';
    const icon = 'dummyIcon';
    const text = 'dummyText';
    const link = 'dummyLink';
    component.showToast(ToastSeverity.WARNING, title, icon, text, link);
    component.showToast(ToastSeverity.WARNING, title, icon, text, link);
    fixture.detectChanges();

    const toastItemElements: HTMLElement[] =
      fixture.nativeElement.querySelectorAll('.p-toast-message');
    expect(toastItemElements.length).toEqual(2);
  });
  it('should remove the toast when close button clicked', () => {
    const title = 'dummyTitle';
    const icon = 'dummyIcon';
    const text = 'dummyText';
    const link = 'dummyLink';
    messageService.clear();
    component.showToast(ToastSeverity.WARNING, title, icon, text, link);
    const spy = jest.spyOn(component, 'closeToast');
    fixture.detectChanges();
    const messages = fixture.debugElement.query(By.directive(Toast))
      .componentInstance.messages;
    const closeButtonElement = fixture.nativeElement.querySelector(
      'p-toastitem div div[id="' + messages[0].id + '"] p-button',
    );
    const messageToBeClosed = { ...messages[0] };
    closeButtonElement.click();
    expect(spy).toHaveBeenCalled();
    expect(spy).toHaveBeenCalledWith(messageToBeClosed);
  });
});

