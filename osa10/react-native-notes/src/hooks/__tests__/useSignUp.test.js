jest.mock('@apollo/client', () => {
  const actual = jest.requireActual('@apollo/client');
  return { ...actual, useMutation: jest.fn() };
});

const { useMutation } = require('@apollo/client');

describe('useSignUp', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetModules();
  });

  it('calls mutate with variables and returns user', async () => {
    const { useMutation } = require('@apollo/client');
    const mockMutate = jest.fn().mockResolvedValue({ data: { createUser: { id: '1', username: 'alice' } } });
    useMutation.mockImplementation(() => [mockMutate, {}]);

    const useSignUp = require('../useSignUp').default;
    const { signUp } = useSignUp();

    const res = await signUp({ username: 'alice', password: 'pw' });

    expect(mockMutate).toHaveBeenCalledTimes(1);
    expect(mockMutate).toHaveBeenCalledWith({ variables: { user: { username: 'alice', password: 'pw' } } });
    expect(res).toEqual({ id: '1', username: 'alice' });
  });
});