import signInFlow from '../signInFlow';

describe('signInFlow', () => {
  it('calls storage and resets apollo client when token returned', async () => {
    const signInFn = jest.fn().mockResolvedValue({ accessToken: 'tok' });
    const storage = { setAccessToken: jest.fn() };
    const apollo = { resetStore: jest.fn().mockResolvedValue(null) };

    const res = await signInFlow(signInFn, storage, apollo, { username: 'a', password: 'b' });

    expect(signInFn).toHaveBeenCalledWith({ username: 'a', password: 'b' });
    expect(storage.setAccessToken).toHaveBeenCalledWith('tok');
    expect(apollo.resetStore).toHaveBeenCalled();
    expect(res).toEqual({ accessToken: 'tok' });
  });

  it('does not call storage or apollo.resetStore when no token', async () => {
    const signInFn = jest.fn().mockResolvedValue({});
    const storage = { setAccessToken: jest.fn() };
    const apollo = { resetStore: jest.fn() };

    const res = await signInFlow(signInFn, storage, apollo, { username: 'a', password: 'b' });

    expect(storage.setAccessToken).not.toHaveBeenCalled();
    expect(apollo.resetStore).not.toHaveBeenCalled();
    expect(res).toEqual({});
  });
});
