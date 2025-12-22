import AuthStorage from '../authStorage';
import AsyncStorage from '@react-native-async-storage/async-storage';

describe('AuthStorage', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.clearAllMocks();
  });

  it('stores and retrieves token', async () => {
    await AuthStorage.setAccessToken('abc');
    expect(AsyncStorage.setItem).toHaveBeenCalledWith('auth:token', 'abc');

    const token = await AuthStorage.getAccessToken();
    expect(token).toBe('abc');
  });

  it('removes token', async () => {
    await AuthStorage.setAccessToken('xyz');
    let token = await AuthStorage.getAccessToken();
    expect(token).toBe('xyz');

    await AuthStorage.removeAccessToken();
    expect(AsyncStorage.removeItem).toHaveBeenCalledWith('auth:token');
    token = await AuthStorage.getAccessToken();
    expect(token).toBeNull();
  });
});
