import { validationSchema } from '../ReviewForm';

describe('ReviewForm validation', () => {
  it('rejects empty values', async () => {
    await expect(validationSchema.validate({ ownerName: '', repositoryName: '', rating: '' })).rejects.toBeTruthy();
  });

  it('accepts valid values', async () => {
    await expect(validationSchema.validate({ ownerName: 'o', repositoryName: 'r', rating: 50 })).resolves.toBeDefined();
  });
});