import SignIn, { validationSchema } from '../SignIn';

describe('SignIn module', () => {
  it('exports a SignIn component', () => {
    expect(typeof SignIn).toBe('function');
  });

  it('validationSchema rejects empty fields and accepts valid', async () => {
    await expect(validationSchema.validate({ username: '', password: '' })).rejects.toBeTruthy();
    await expect(validationSchema.validate({ username: 'a', password: 'b' })).resolves.toBeDefined();
  });
});
