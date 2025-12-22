import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = 'auth:token';

const setAccessToken = async (token) => {
  await AsyncStorage.setItem(TOKEN_KEY, token);
};

const getAccessToken = async () => {
  return AsyncStorage.getItem(TOKEN_KEY);
};

const removeAccessToken = async () => {
  await AsyncStorage.removeItem(TOKEN_KEY);
};

export default {
  setAccessToken,
  getAccessToken,
  removeAccessToken,
};
