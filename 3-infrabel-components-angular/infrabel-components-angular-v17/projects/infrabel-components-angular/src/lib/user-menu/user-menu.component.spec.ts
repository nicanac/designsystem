import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserMenuComponent } from './user-menu.component';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('UserMenuComponent', () => {
  let component: UserMenuComponent;
  let fixture: ComponentFixture<UserMenuComponent>;
  const mockUser = { fullname: 'John Doe' };

  const byCss = (
    selector: string,
    searchIn: DebugElement = fixture.debugElement,
  ) => searchIn.query(By.css(selector));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoopAnimationsModule, UserMenuComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UserMenuComponent);
    component = fixture.componentInstance;
  });

  it('should create UserMenuComponent', () => {
    console.log('whitout INIT', fixture.debugElement.nativeElement.outerHTML);
    expect(component).toBeTruthy();
  });

  describe('should display or not button and tieredMenu', () => {
    it('should render button and tieredMenu when model is provided', () => {
      component.model = [{ label: 'Label', icon: ' Icon' }];
      fixture.detectChanges();

      const buttonElement = byCss('p-button');
      const tieredMenuElement = byCss('p-tieredMenu');

      expect(buttonElement).toBeTruthy();
      expect(tieredMenuElement).toBeTruthy();
    });
    it('should not render button and tieredMenu when model is empty', () => {
      component.model = [];
      fixture.detectChanges();

      const buttonElement = byCss('p-button');
      const tieredMenuElement = byCss('p-tieredMenu');

      expect(buttonElement).toBeFalsy();
      expect(tieredMenuElement).toBeFalsy();
    });

    it('should not render button and tieredMenu when model is undefined', () => {
      component.model = undefined;
      fixture.detectChanges();

      const buttonElement = byCss('p-button');
      const tieredMenuElement = byCss('p-tieredMenu');

      expect(buttonElement).toBeFalsy();
      expect(tieredMenuElement).toBeFalsy();
    });
    it('should not render button and tieredMenu when model is null', () => {
      component.model = null;
      fixture.detectChanges();

      const buttonElement = byCss('p-button');
      const tieredMenuElement = byCss('p-tieredMenu');

      expect(buttonElement).toBeFalsy();
      expect(tieredMenuElement).toBeFalsy();
    });
  });

  describe('should display or not user avatar', () => {
    it('should render empty avatar when model is provided, user is not provided', () => {
      component.model = [{ label: 'Label', icon: ' Icon' }];
      fixture.detectChanges();

      const avatarElement = byCss('p-avatar');
      const circleElement = byCss('.p-avatar-circle');

      expect(avatarElement).toBeTruthy();
      expect(circleElement).toBeTruthy();
    });
    it('should render empty avatar when model is not provided, user is not provided', () => {
      component.model = [];
      fixture.detectChanges();

      const avatarElement = byCss('p-avatar');
      const circleElement = byCss('.p-avatar-circle');

      expect(avatarElement).toBeTruthy();
      expect(circleElement).toBeTruthy();
    });

    it('should render avatar with icon when showIcon is true', () => {
      component.showIcon = true;
      fixture.detectChanges();

      const userIconElement = byCss('p-avatar .fa-user');
      expect(userIconElement).toBeTruthy();
    });

    it('should render avatar with picture when user with picture is provided, showIcon is false', () => {
      component.showIcon = false;
      component.user = {
        ...mockUser,
        picture: './assets/images/avatar-picture.png',
      };
      fixture.detectChanges();

      const userPictureElement = byCss('p-avatar img');
      expect(userPictureElement).toBeTruthy();
    });

    it('should render avatar with user initials when fullname user is provided, showIcon is false', () => {
      component.showIcon = false;
      component.user = mockUser;
      fixture.detectChanges();

      const userInitialsSpan = byCss('p-avatar .p-avatar-text').nativeElement
        .innerText;
      const expectedInitials = 'JD';

      expect(userInitialsSpan).toBe(expectedInitials);
    });

    it('should render avatar with user initials when user is provided and showIcon are not provided', () => {
      component.user = mockUser;
      fixture.detectChanges();

      const userInitialsSpan = byCss('p-avatar .p-avatar-text').nativeElement
        .innerText;
      const expectedInitials = 'JD';

      expect(userInitialsSpan).toBe(expectedInitials);
    });
  });
  describe('should display or not user fullname', () => {
    it('should render fullName when user is provided', () => {
      component.user = mockUser;
      fixture.detectChanges();

      const spansContent = fixture.debugElement.queryAll(By.css('span'));
      const userFullNameSpanElement = spansContent[1].nativeElement.innerText;

      const expectedUser = 'John Doe';

      expect(userFullNameSpanElement).toContain(expectedUser);
    });

    it('should not render fullName when user is undefined', () => {
      component.user = undefined;
      fixture.detectChanges();

      const spansContent = fixture.debugElement.queryAll(By.css('span'));
      const userFullNameSpanElement = spansContent[1]?.nativeElement.innerText;

      expect(userFullNameSpanElement).toBe(undefined);
    });

    it('should not render fullName when user is null', () => {
      component.user = null;
      fixture.detectChanges();

      const spansContent = fixture.debugElement.queryAll(By.css('span'));
      const userFullNameSpanElement = spansContent[1]?.nativeElement.innerText;

      expect(userFullNameSpanElement).toBe(undefined);
    });

    it('should not render fullName when user is not provided', () => {
      fixture.detectChanges();

      const spansContent = fixture.debugElement.queryAll(By.css('span'));
      const userFullNameSpanElement = spansContent[1]?.nativeElement.innerText;

      expect(userFullNameSpanElement).toBe(undefined);
    });
  });
});
