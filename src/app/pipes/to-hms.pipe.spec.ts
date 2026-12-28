import { ToHmsPipe } from './to-hms.pipe';

describe('ToHmsPipe', () => {
  it('create an instance', () => {
    const pipe = new ToHmsPipe();
    expect(pipe).toBeTruthy();
  });

  it('carries rounded seconds into the next minute and hour', () => {
    const pipe = new ToHmsPipe();
    expect(pipe.transform(59.49)).toBe('0:59');
    expect(pipe.transform(59.96)).toBe('1:00');
    expect(pipe.transform(3599.49)).toBe('59:59');
    expect(pipe.transform(3599.96)).toBe('1:00:00');
  });
});
