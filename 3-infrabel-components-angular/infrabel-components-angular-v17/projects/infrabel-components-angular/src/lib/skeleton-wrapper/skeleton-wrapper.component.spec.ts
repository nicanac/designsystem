import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkeletonWrapperComponent } from './skeleton-wrapper.component';

describe('SkeletonWrapperComponent', () => {
  let component: SkeletonWrapperComponent;
  let fixture: ComponentFixture<SkeletonWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkeletonWrapperComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SkeletonWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
