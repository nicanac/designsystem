import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule, Routes } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { highlight } from 'pretty-html-log';
import { PushNotificationsComponent } from './push-notifications.component';

describe('PushNotificationsComponent', () => {
  let component: PushNotificationsComponent;
  let fixture: ComponentFixture<PushNotificationsComponent>;

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    console.log('starts here ---------------->');

    const routes: Routes = [
      {
        path: 'dummy',
        title: 'Dummy',
        redirectTo: 'fake-url',
      },
    ];

    await TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        PushNotificationsComponent,
        TranslateModule.forRoot(),
        RouterModule.forRoot(routes),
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

    const divElement = byCss('.p-overlaypanel-content');

    expect(divElement).toBeTruthy();
    expect(
      divElement.nativeElement.innerText.includes('infrabel.notifications'),
    ).toBe(true);
  });

  it('Should add a button with aria-label infrabel.showNotifications to toggle overlay by default', () => {
    const btnElement = byCss(
      'p-button[aria-label="infrabel.showNotifications"]',
    );

    console.log(highlight(btnElement.nativeElement.outerHTML));

    expect(btnElement).toBeTruthy();
  });

  it('Should add an NoNotification text when no notifications are provided', () => {
    component.notifications = null;
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const divElement = byCss('.p-overlaypanel-content');

    expect(
      divElement.nativeElement.innerText.includes('infrabel.noNotifications'),
    ).toBe(true);
  });

  it('Should not add a NoNotification text when notifications are provided', () => {
    component.notifications = [
      {
        description: 'NOTIFICATION DESCRIPTION',
        id: '',
        isRead: false,
        time: new Date(),
        title: 'NOTIFICATION TITLE',
      },
    ];
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const divElement = byCss('.p-overlaypanel-content');
    const buttonElement = byCss('li', divElement);

    expect(
      divElement.nativeElement.innerText.includes('infrabel.noNotifications'),
    ).toBe(false);

    expect(buttonElement).toBeTruthy();
    expect(
      buttonElement.nativeElement.innerText.includes('NOTIFICATION TITLE'),
    ).toBe(true);
  });

  it('Should show one link and one clear button when show buttons is true and seeAllUrl is provided', () => {
    component.seeAllUrl = 'SEE ALL URL';
    component.showButtons = true;
    component.notifications = [
      {
        description: 'NOTIFICATION DESCRIPTION',
        id: '',
        isRead: false,
        time: new Date(),
        title: 'NOTIFICATION TITLE',
      },
    ];
    component.show(new MouseEvent('click'), component.btn.el.nativeElement);
    fixture.detectChanges();

    const linkElement = byCss(
      '.p-overlaypanel-content inf-link[linklabel="infrabel.seeAll"]',
    );

    const buttonElement = byCss(
      '.p-overlaypanel-content inf-link[linklabel="infrabel.seeAll"] + p-button',
    );

    expect(linkElement).toBeTruthy();
    expect(
      linkElement.nativeElement.innerText.includes('infrabel.seeAll'),
    ).toBe(true);

    expect(buttonElement).toBeTruthy();
    expect(
      buttonElement.nativeElement.innerText.includes('infrabel.clearAll'),
    ).toBe(true);
  });
});
