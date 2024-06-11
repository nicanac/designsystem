import { Component, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterLink, RouterModule, Routes } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LinkComponent } from './link.component';

@Component({
  selector: 'int-test',
  standalone: true,
  template: `<inf-link #link> </inf-link>`,
  imports: [LinkComponent, RouterLink],
})
class TestLinkComponent {
  @ViewChild('link') wrappedLink: LinkComponent;
}

describe('LinkComponent', () => {
  let component: TestLinkComponent;
  let fixture: ComponentFixture<TestLinkComponent>;

  const fqs = <T>(selector: string): T | null => {
    const foundElement = fixture.nativeElement.querySelector(selector);
    if (foundElement) return foundElement as T;
    return foundElement;
  };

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
        TranslateModule.forRoot(),
        RouterModule.forRoot(routes),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TestLinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.wrappedLink).toBeTruthy();
  });

  it('should create <a> element with router link when url is not http', () => {
    const expectedUrl = '/fake_url';
    component.wrappedLink.url = expectedUrl;
    fixture.detectChanges();

    const linkElement = fqs<HTMLLinkElement>('a');

    expect(linkElement.getAttribute('ng-reflect-router-link')).toBe(
      expectedUrl,
    );
  });

  it('should create <a> element with href when url is http', () => {
    const expectedUrl = 'http://fake_url';
    component.wrappedLink.url = expectedUrl;
    fixture.detectChanges();

    const linkElement = fqs<HTMLLinkElement>('a');

    expect(linkElement.getAttribute('target')).toBe('_blank');
    expect(linkElement.getAttribute('rel')).toBe('noopener');
    expect(linkElement.getAttribute('href')).toBe(expectedUrl);
  });
});
