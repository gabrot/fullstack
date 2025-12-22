import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import * as yup from 'yup';

const styles = StyleSheet.create({
  container: { padding: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8 },
  button: { backgroundColor: '#0366d6', padding: 10, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '700' },
  error: { color: '#d73a4a' },
});

const validationSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

const SignIn = ({ onSubmit }) => {
  const [values, setValues] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});

  const handleSubmit = async () => {
    try {
      await validationSchema.validate(values, { abortEarly: false });
      setErrors({});
      console.log(values);
      onSubmit && onSubmit(values);
    } catch (e) {
      const errObj = {};
      if (e.inner) {
        e.inner.forEach((err) => {
          errObj[err.path] = err.message;
        });
      }
      setErrors(errObj);
    }
  };

  return (
    <View style={styles.container}>
      <Text>Sign in</Text>
      <TextInput
        placeholder="Username"
        value={values.username}
        onChangeText={(t) => setValues((v) => ({ ...v, username: t }))}
        testID="input-username"
        style={[styles.input, errors.username ? { borderColor: '#d73a4a' } : null]}
      />
      {errors.username && <Text style={styles.error}>{errors.username}</Text>}
      <TextInput
        placeholder="Password"
        value={values.password}
        onChangeText={(t) => setValues((v) => ({ ...v, password: t }))}
        secureTextEntry
        testID="input-password"
        style={[styles.input, errors.password ? { borderColor: '#d73a4a' } : null]}
      />
      {errors.password && <Text style={styles.error}>{errors.password}</Text>}
      <Pressable onPress={handleSubmit} style={styles.button} testID="signin-submit">
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
    </View>
  );
};

export { validationSchema };
export default SignIn;
