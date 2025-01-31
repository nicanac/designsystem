import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppnameLogoComponent } from './appname-logo.component';

describe('AppnameLogoComponent', () => {
  let component: AppnameLogoComponent;
  let fixture: ComponentFixture<AppnameLogoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppnameLogoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppnameLogoComponent);
    fixture.detectChanges();
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

