import { validationSchema } from '../SignUpForm';

describe('SignUpForm validation', () => {
  it('rejects empty and mismatched passwords', async () => {
    await expect(validationSchema.validate({ username: '', password: '', passwordConfirm: '' })).rejects.toBeTruthy();
    await expect(validationSchema.validate({ username: 'a', password: '1234', passwordConfirm: 'abcd' })).rejects.toBeTruthy();
  });

  it('accepts valid input', async () => {
    await expect(validationSchema.validate({ username: 'a', password: '12345', passwordConfirm: '12345' })).resolves.toBeDefined();
  });
});