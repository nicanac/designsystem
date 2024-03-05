import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppnameLogoPageComponent } from './appname-logo-page.component';

describe('AppnameLogoPageComponent', () => {
  let component: AppnameLogoPageComponent;
  let fixture: ComponentFixture<AppnameLogoPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppnameLogoPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AppnameLogoPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
