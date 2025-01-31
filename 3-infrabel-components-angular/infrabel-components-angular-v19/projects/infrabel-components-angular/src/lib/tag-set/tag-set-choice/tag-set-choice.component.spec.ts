import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TagSetChoiceComponent } from './tag-set-choice.component';

describe('TagSetChoiceComponent', () => {
  let component: TagSetChoiceComponent;
  let fixture: ComponentFixture<TagSetChoiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TagSetChoiceComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TagSetChoiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
