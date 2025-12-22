import { useMutation } from '@apollo/client';
import { AUTHENTICATE_USER } from '../graphql/mutations';

const useSignIn = () => {
  const [mutate, result] = useMutation(AUTHENTICATE_USER);

  const signIn = async ({ username, password }) => {
    const variables = { credentials: { username, password } };
    const { data } = await mutate({ variables });
    return data?.authenticate;
  };

  return { signIn, result };
};

export default useSignIn;
