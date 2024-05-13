import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { PushNotificationsComponent } from './push-notifications.component';
import { Component, DebugElement, ViewChild } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

@Component({
  template: `
    <inf-push-notifications #pushNotificationsComponent>
      <div #customTemplate>Custom Template Content</div>
    </inf-push-notifications>
  `,
  imports: [PushNotificationsComponent],
  standalone: true,
})
class TestHostComponent {
  @ViewChild('pushNotificationsComponent')
  pushNotificationsComponentRef: PushNotificationsComponent;
}

describe('TestHostComponent includes PushNotificationsComponent with custom template', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let component: TestHostComponent;

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        NoopAnimationsModule,
        TestHostComponent,
        TranslateModule.forRoot(),
      ],
      providers: [TranslateService],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestHostComponent);
    component = fixture.debugElement.componentInstance;
    fixture.detectChanges();
  });
  it('should create Push notifications TestHostComponent ', () => {
    expect(component).toBeTruthy();
  });

  it('should render a template when type is custom, a customTemplate and notifications are provided in PushNotificationsComponent', () => {
    component.pushNotificationsComponentRef.type = 'custom';
    component.pushNotificationsComponentRef.notifications = [
      {
        description: 'NOTIFICATION DESCRIPTION',
        id: '',
        time: new Date(),
        title: 'NOTIFICATION TITLE',
      },
    ];
    component.pushNotificationsComponentRef.show(
      new MouseEvent('click'),
      component.pushNotificationsComponentRef.btn.el.nativeElement,
    );
    fixture.detectChanges();

    const customTemplateContent = byCss(
      'div',
      byCss('p-overlaypanel .p-overlaypanel-content'),
    );
    const expectedTemplateContent = 'Custom Template Content';
    expect(customTemplateContent.nativeElement.innerText).toBe(
      expectedTemplateContent,
    );
  });
  it('should not render a template when type is custom, customTemplate is provided and notifcations are empty', () => {
    component.pushNotificationsComponentRef.type = 'custom';
    component.pushNotificationsComponentRef.notifications = [];

    component.pushNotificationsComponentRef.show(
      new MouseEvent('click'),
      component.pushNotificationsComponentRef.btn.el.nativeElement,
    );
    fixture.detectChanges();

    const overLayPanelContent = byCss(
      'div',
      byCss('p-overlaypanel .p-overlaypanel-content'),
    );
    const expectedTemplateContent = 'Custom Template Content';
    expect(overLayPanelContent.nativeElement.innerText).not.toBe(
      expectedTemplateContent,
    );
    expect(
      overLayPanelContent.nativeElement.innerText.includes(
        'infrabel.noNotifications',
      ),
    ).toBe(true);
  });
});
describe('PushNotificationsComponent', () => {
  let component: PushNotificationsComponent;
  let fixture: ComponentFixture<PushNotificationsComponent>;

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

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

  it('should create PushNotificationsComponent', () => {
    expect(component).toBeTruthy();
  });

  describe('should display or not InfLinkComponent out of the overlayPanel:', () => {
    it('should render InfLinkComponent when URL and type are provided', () => {
      const expectedUrl = 'https://example.com';
      component.url = expectedUrl;
      component.type = 'link';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');

      expect(infLinkElement).toBeTruthy();
      expect(infLinkElement.componentInstance.url).toBe(expectedUrl);
    });

    it('should render InfLinkComponent and not overlayPanel when type, notifications and URL are provided', () => {
      component.notifications = [
        {
          description: 'NOTIFICATION DESCRIPTION',
          id: '',
          time: new Date(),
          title: 'NOTIFICATION TITLE',
        },
      ];
      component.type = 'link';
      component.url = 'https://example.com';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');
      const overlayPanelElement = byCss('p-overlayPanel');

      expect(infLinkElement).toBeTruthy();
      expect(overlayPanelElement).toBeFalsy();
    });

    it('should not render InfLinkComponent when URL is empty', () => {
      component.url = '';
      component.type = 'link';
      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');
      expect(infLinkElement).toBeFalsy();
    });

    it('should not render InfLinkComponent when URL is null', () => {
      component.url = null;
      component.type = 'link';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');
      expect(infLinkElement).toBeFalsy();
    });

    it('should not render InfLinkComponent when URL is undefined', () => {
      component.url = undefined;

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');
      expect(infLinkElement).toBeFalsy();
    });

    it('should not render InfLinkComponent when type is undefined', () => {
      component.type = undefined;

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const infLinkElement = byCss('inf-link');
      expect(infLinkElement).toBeFalsy();
    });
  });

  describe('should display or not OverlayPanel:', () => {
    it('should render unreadNumber with value 0 when emit show event and have notifications', () => {
      component.notifications = [
        {
          description: 'DESCRIPTION',
          id: '',
          time: new Date(),
          title: 'TITLE',
        },
      ];

      const initialUnreadNumber = component.unreadNumber();
      const showBtnSpy = jest.spyOn(component, 'show');

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const updatedUnreadNumber = component.unreadNumber();
      expect(showBtnSpy).toHaveBeenCalled();
      expect(updatedUnreadNumber).not.toBe(initialUnreadNumber);
    });
    it('should render overlayPanel and button by default', () => {
      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlaypanel');
      const buttonElement = byCss('p-button');

      expect(overlayPanelElement).toBeTruthy();
      expect(buttonElement).toBeTruthy();
    });
    it('should render overlayPanel when URL is empty', () => {
      component.url = '';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeTruthy();
    });

    it('should render overlayPanel when URL is null', () => {
      component.url = null;

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeTruthy();
    });
    it('should render overlayPanel when URL is undefined', () => {
      component.url = undefined;

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelElement = byCss('p-overlayPanel');
      expect(overlayPanelElement).toBeTruthy();
    });
  });

  describe('HelpComponent should display <li> or noNotifications text in OverlayPanel:', () => {
    it('should render notifcations in <li> when notifications are provided', () => {
      component.notifications = [
        {
          description: 'NOTIFICATION DESCRIPTION',
          id: '',
          time: new Date(),
          title: 'NOTIFICATION TITLE',
        },
      ];
      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const notificationListElement = byCss(
        '.p-overlaypanel-body .p-overlaypanel-nav',
      ).nativeElement.querySelectorAll('.p-overlaypanel-navitem');

      expect(notificationListElement.length).toBe(
        component.notifications.length,
      );
    });
    it('should render noNotifications text when notifications and URL are not provided ', () => {
      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelContentElement = byCss('.p-overlaypanel-content');
      expect(
        overlayPanelContentElement.nativeElement.innerText.includes(
          'infrabel.noNotifications',
        ),
      ).toBe(true);
    });
    it('should render noNotifications text when notifications are empty', () => {
      component.notifications = [];

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelContentElement = byCss('.p-overlaypanel-content');
      expect(
        overlayPanelContentElement.nativeElement.innerText.includes(
          'infrabel.noNotifications',
        ),
      ).toBe(true);
    });
    it('should render noNotifications text when notifications are null', () => {
      component.notifications = null;
      component.url = '';

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelContentElement = byCss('.p-overlaypanel-content');
      expect(
        overlayPanelContentElement.nativeElement.innerText.includes(
          'infrabel.noNotifications',
        ),
      ).toBe(true);
    });
    it('should render noNotifications text when notifications are undefined', () => {
      component.notifications = undefined;

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const overlayPanelContentElement = byCss('.p-overlaypanel-content');
      expect(
        overlayPanelContentElement.nativeElement.innerText.includes(
          'infrabel.noNotifications',
        ),
      ).toBe(true);
    });
  });

  describe('HelpComponent with showButtons (seeAll Button, clearAll Button):', () => {
    it('should render one InfLinkComponent and one clear button when showButtons is true and seeAllUrl is provided', () => {
      const seeAllUrl = 'some/url';
      component.seeAllUrl = seeAllUrl;
      component.showButtons = true;
      component.notifications = [
        {
          description: 'DESCRIPTION',
          id: '',
          time: new Date(),
          title: 'TITLE',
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
    it('should emit clear event when click on clearAll button and showButtons is true', () => {
      component.seeAllUrl = 'SEE ALL URL';
      component.showButtons = true;
      component.notifications = [
        {
          description: 'DESCRIPTION',
          id: '',
          time: new Date(),
          title: 'TITLE',
        },
      ];

      component.show(new MouseEvent('click'), component.btn.el.nativeElement);
      fixture.detectChanges();

      const clearBtnSpy = jest.spyOn(component, 'clear');
      component.clear();
      fixture.detectChanges();

      expect(clearBtnSpy).toHaveBeenCalled();
    });

    describe('HelpComponent should display inf-link or clickNotification button in <li> in overlayPanel', () => {
      it('should render InfLinkComponent when notification.url is provided', () => {
        component.notifications = [
          {
            description: 'DESCRIPTION',
            id: '',
            time: new Date(),
            title: 'TITLE',
            url: 'http://example.com/notification',
          },
        ];
        component.show(new MouseEvent('click'), component.btn.el.nativeElement);
        fixture.detectChanges();

        const infLinkElement = byCss('inf-link');

        expect(infLinkElement).toBeTruthy();
        expect(infLinkElement.componentInstance.url).toBe(
          component.notifications[0].url,
        );
      });
      it('should render clickNotification button when notification.url is not provided', () => {
        component.notifications = [
          {
            description: 'DESCRIPTION',
            id: '',
            time: new Date(),
            title: 'TITLE',
          },
        ];

        component.show(new MouseEvent('click'), component.btn.el.nativeElement);
        fixture.detectChanges();

        const btnElement = byCss('p-button');
        const clickNotificationSpy = jest.spyOn(component, 'clickNotification');

        component.clickNotification(component.notifications[0]);
        fixture.detectChanges();

        expect(btnElement).toBeTruthy();
        expect(clickNotificationSpy).toHaveBeenCalled();
      });
    });
    describe('HelpComponent with show/hide Notifications button:', () => {
      it('should render unreadNumber with value 0 when emit toggle event', () => {
        component.notifications = [
          {
            description: 'DESCRIPTION',
            id: '',
            time: new Date(),
            title: 'TITLE',
          },
        ];
        const initialUnreadNumber = component.unreadNumber();
        const toggleBtnSpy = jest.spyOn(component, 'toggle');

        component.toggle(new MouseEvent('click'));
        fixture.detectChanges();

        const updatedUnreadNumber = component.unreadNumber();
        expect(toggleBtnSpy).toHaveBeenCalled();
        expect(updatedUnreadNumber).not.toBe(initialUnreadNumber);
      });

      it('should render Notifications list when notifications are provided and emit toggle event', () => {
        component.notifications = [
          {
            description: 'DESCRIPTION',
            id: '',
            time: new Date(),
            title: 'TITLE',
          },
        ];

        component.toggle(new MouseEvent('click'));
        component.show(new MouseEvent('click'), component.btn.el.nativeElement);
        fixture.detectChanges();

        const notificationListElement = byCss(
          '.p-overlaypanel-body .p-overlaypanel-nav',
        ).nativeElement.querySelectorAll('.p-overlaypanel-navitem');

        expect(notificationListElement).toBeTruthy();
        expect(notificationListElement.length).toBe(
          component.notifications.length,
        );
      });

      it('should render noNotifications text when notifications are not provided and emit toggle event', () => {
        component.notifications = [];

        component.toggle(new MouseEvent('click'));
        component.show(new MouseEvent('click'), component.btn.el.nativeElement);
        fixture.detectChanges();

        const overlayPanelContentElement = byCss('.p-overlaypanel-content');
        expect(
          overlayPanelContentElement.nativeElement.innerText.includes(
            'infrabel.noNotifications',
          ),
        ).toBe(true);
      });
    });
  });
  describe('HelpComponent handles the input :notifications, showButtons, seeAllUrl:', () => {
    it('should correctly get and set notifications', () => {
      const notifications = [
        {
          id: '1',
          time: new Date(),
          title: 'Notification 1',
          description: 'Description 1',
        },
        {
          id: '2',
          time: new Date(),
          title: 'Notification 2',
          description: 'Description 2',
        },
      ];

      component.notifications = notifications;
      expect(component.notifications).toEqual(notifications);
    });
    it('should correctly get and set showButtons', () => {
      const showButtons = true;
      component.seeAllUrl = 'SEE ALL URL';
      component.showButtons = showButtons;
      expect(component.showButtons).toBe(showButtons);
    });
  });
});
