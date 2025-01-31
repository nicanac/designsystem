import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component, ViewChild } from '@angular/core';
import { InfTemplateDirective } from './inf-template.directive';

@Component({
  template: `
    <ng-template
      [infTemplate]="infTemplate"
      [type]="type"
    >
      <div>Test Template Content</div>
    </ng-template>
  `,
  standalone: true,
  imports: [InfTemplateDirective],
})
class TestInfTemplateComponent {
  @ViewChild(InfTemplateDirective) infDirective!: InfTemplateDirective;
  infTemplate: string;
  type: string;
}

describe('InfTemplateDirective', () => {
  let component: TestInfTemplateComponent;
  let fixture: ComponentFixture<TestInfTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestInfTemplateComponent, InfTemplateDirective],
    }).compileComponents();

    fixture = TestBed.createComponent(TestInfTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  const testInfTemplateCases = [
    { infTemplate: 'exampleTemplate', type: 'initialType' },
    { infTemplate: 'changeTemplate', type: 'changeType' },
    { infTemplate: 'exampleTemplate', type: undefined },
    { infTemplate: 'exampleTemplate', type: null },
    { infTemplate: undefined, type: 'someType' },
    { infTemplate: null, type: 'anotherType' },
  ];

  testInfTemplateCases.forEach((testCase) => {
    it(`should create TestInfTemplateComponent with directive instance and test case "${testCase.infTemplate}" and "${testCase.type}"`, () => {
      component.infTemplate = testCase.infTemplate;
      component.type = testCase.type;
      fixture.detectChanges();

      const directive = component.infDirective;
      expect(component).toBeTruthy();
      expect(directive).toBeDefined();
    });

    it(`should have the correct "type" input set to "${testCase.type}" for infTemplate "${testCase.infTemplate}"`, () => {
      component.infTemplate = testCase.infTemplate;
      component.type = testCase.type;
      fixture.detectChanges();

      const directive = component.infDirective;
      expect(directive.type).toBe(testCase.type);
    });

    it(`should return the correct "infTemplate" from getType() for infTemplate "${testCase.infTemplate}" and type "${testCase.type}"`, () => {
      component.infTemplate = testCase.infTemplate;
      component.type = testCase.type;
      fixture.detectChanges();

      const directive = component.infDirective;
      expect(directive.getType()).toBe(testCase.infTemplate);
    });
  });
});
