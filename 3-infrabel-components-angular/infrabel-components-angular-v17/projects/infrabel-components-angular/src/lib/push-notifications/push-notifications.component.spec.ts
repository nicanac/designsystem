import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { PushNotificationsComponent } from './push-notifications.component';

describe('PushNotificationsComponent', () => {
  let component: PushNotificationsComponent;
  let fixture: ComponentFixture<PushNotificationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        PushNotificationsComponent,
        TranslateModule.forRoot(),
      ],
      providers: [TranslateService],
    }).compileComponents();

    fixture = TestBed.createComponent(PushNotificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should add a title with text infrabel.notifications by default', () => {
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const divElement = fixture.debugElement.query(
      By.css('.p-overlaypanel-content'),
    );

    expect(divElement).toBeTruthy();
    expect(
      divElement.nativeElement.innerText.includes('infrabel.notifications'),
    ).toBe(true);
  });

  it('Should add an NoNotification text when no notifications provided', () => {
    component.notifications = null;
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const divElement = fixture.debugElement.query(
      By.css('.p-overlaypanel-content'),
    );

    expect(
      divElement.nativeElement.innerText.includes('infrabel.noNotifications'),
    ).toBe(true);
  });

  it('Should not add a NoNotification text when notifications provided', () => {
    component.notifications = [
      { description: '', id: '', isRead: false, time: new Date(), title: '' },
    ];
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const divElement = fixture.debugElement.query(
      By.css('.p-overlaypanel-content'),
    );

    expect(
      divElement.nativeElement.innerText.includes('infrabel.noNotifications'),
    ).toBe(false);
  });
});
