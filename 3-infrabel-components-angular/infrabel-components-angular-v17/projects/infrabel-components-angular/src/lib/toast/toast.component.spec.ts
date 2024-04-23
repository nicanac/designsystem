import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MessageService } from 'primeng/api';
import { ToastComponent } from './toast.component';
import { Toast } from 'primeng/toast';
import { By } from '@angular/platform-browser';
import { ToastSeverity } from './toast.severity';

describe('ToasterComponent', () => {
  let component: ToastComponent;
  let fixture: ComponentFixture<ToastComponent>;
  let messageService: MessageService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastComponent, NoopAnimationsModule],
      providers: [MessageService],
    }).compileComponents();
    messageService = TestBed.inject(MessageService);
    fixture = TestBed.createComponent(ToastComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
    fixture.detectChanges();
    fixture.detectChanges();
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
    const toastItemElement: HTMLElement = fqs('p-toastitem>div');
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
    const toastItemElement: HTMLElement = fqs('p-toastitem>div');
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
    const toastItemElement: HTMLElement = fqs('p-toastitem>div');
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
    const toastItemElement: HTMLElement = fqs('p-toastitem>div');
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
      fixture.nativeElement.querySelectorAll('p-toastitem');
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
    closeButtonElement.click();
    expect(spy).toHaveBeenCalled();
    expect(spy).toHaveBeenCalledWith(messages[0]);
  });
});

