import { ValuesRangePipe } from './values-range.pipe';


describe('ValuesRangePipe', () => {
  let pipe: ValuesRangePipe;

  beforeEach(() => {
    pipe = new ValuesRangePipe();
  });

  it('should create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return empty string for an empty array', () => {
    expect(pipe.transform([])).toBe('');
  });

  it('should handle array with less than two elements', () => {
    expect(pipe.transform([10])).toBe('');
  });

  it('should handle array with more than two elements', () => {
    expect(pipe.transform([10, 20, 30, 40])).toBe('');
  });
  it('should format range without unit if unit is not provided', () => {
    expect(pipe.transform([10, 20])).toBe('10 - 20');
  });

  it('should format range with unit when provided', () => {
    expect(pipe.transform([10, 20], 'kg')).toBe('10 - 20 kg');
  });
});
