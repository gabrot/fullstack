// Mock @apollo/client.useMutation and verify signIn calls mutate with correct variables
jest.mock('@apollo/client', () => {
  const actual = jest.requireActual('@apollo/client');
  return { ...actual, useMutation: jest.fn() };
});

describe('useSignIn', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.resetModules();
  });

  it('calls mutate with credentials and returns authenticate result', async () => {
    const mockMutate = jest.fn().mockResolvedValue({ data: { authenticate: { accessToken: 'tok', user: { id: '1', username: 'alice' } } } });

    // require mocked apollo client and set the mock implementation
    const apollo = require('@apollo/client');
    apollo.useMutation.mockImplementation(() => [mockMutate, {}]);

    const useSignIn = require('../useSignIn').default;
    const { signIn } = useSignIn();

    const creds = { username: 'alice', password: 'secret' };
    const res = await signIn(creds);

    expect(mockMutate).toHaveBeenCalledTimes(1);
    expect(mockMutate).toHaveBeenCalledWith({ variables: { credentials: creds } });
    expect(res).toEqual({ accessToken: 'tok', user: { id: '1', username: 'alice' } });
  });
});
