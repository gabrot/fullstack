import { useMutation } from '@apollo/client';
import { CREATE_USER } from '../graphql/mutations';

const useSignUp = () => {
  const [mutate, result] = useMutation(CREATE_USER);

  const signUp = async ({ username, password }) => {
    const variables = { user: { username, password } };
    const { data } = await mutate({ variables });
    return data?.createUser;
  };

  return { signUp, result };
};

export default useSignUp;
