import React from 'react';
import { View, TextInput, Pressable, Text, StyleSheet } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';

const styles = StyleSheet.create({
  container: { padding: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8 },
  button: { backgroundColor: '#0366d6', padding: 10, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '700' },
  error: { color: '#d73a4a' },
});

export const validationSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required').min(5),
  passwordConfirm: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match'),
});

const SignUpForm = ({ onSubmit }) => {
  return (
    <Formik
      initialValues={{ username: '', password: '', passwordConfirm: '' }}
      validationSchema={validationSchema}
      onSubmit={async (values, { resetForm }) => {
        await onSubmit({ username: values.username, password: values.password });
        resetForm();
      }}
    >
      {({ handleChange, handleSubmit, values, errors, touched }) => (
        <View style={styles.container}>
          <TextInput testID="su-username" placeholder="Username" value={values.username} onChangeText={handleChange('username')} style={styles.input} />
          {touched.username && errors.username && <Text style={styles.error}>{errors.username}</Text>}

          <TextInput testID="su-password" placeholder="Password" value={values.password} onChangeText={handleChange('password')} secureTextEntry style={styles.input} />
          {touched.password && errors.password && <Text style={styles.error}>{errors.password}</Text>}

          <TextInput testID="su-password-confirm" placeholder="Confirm password" value={values.passwordConfirm} onChangeText={handleChange('passwordConfirm')} secureTextEntry style={styles.input} />
          {touched.passwordConfirm && errors.passwordConfirm && <Text style={styles.error}>{errors.passwordConfirm}</Text>}

          <Pressable testID="su-submit" style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Sign up</Text>
          </Pressable>
        </View>
      )}
    </Formik>
  );
};

export default SignUpForm;
