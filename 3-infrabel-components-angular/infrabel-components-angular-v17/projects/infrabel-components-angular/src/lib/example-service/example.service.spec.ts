import { TestBed } from '@angular/core/testing';
import { ExampleService } from './example.service';

describe('FakeServiceService', () => {
  let service: ExampleService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ExampleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('print method shoud print Hello and my name', () => {
    expect(service.printHello('Jest tester')).toBe('Hello Jest tester');
  });
});
