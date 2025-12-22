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
  ownerName: yup.string().required('Owner name is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup.number().required('Rating is required').min(0).max(100),
  text: yup.string(),
});

const ReviewForm = ({ onSubmit }) => {
  return (
    <Formik
      initialValues={{ ownerName: '', repositoryName: '', rating: '', text: '' }}
      validationSchema={validationSchema}
      onSubmit={async (values, { resetForm }) => {
        await onSubmit(values);
        resetForm();
      }}
    >
      {({ handleChange, handleSubmit, values, errors, touched }) => (
        <View style={styles.container}>
          <TextInput testID="input-owner" placeholder="Owner name" value={values.ownerName} onChangeText={handleChange('ownerName')} style={styles.input} />
          {touched.ownerName && errors.ownerName && <Text style={styles.error}>{errors.ownerName}</Text>}

          <TextInput testID="input-repo" placeholder="Repository name" value={values.repositoryName} onChangeText={handleChange('repositoryName')} style={styles.input} />
          {touched.repositoryName && errors.repositoryName && <Text style={styles.error}>{errors.repositoryName}</Text>}

          <TextInput testID="input-rating" placeholder="Rating (0-100)" value={String(values.rating)} onChangeText={handleChange('rating')} keyboardType="numeric" style={styles.input} />
          {touched.rating && errors.rating && <Text style={styles.error}>{errors.rating}</Text>}

          <TextInput testID="input-text" placeholder="Review" value={values.text} onChangeText={handleChange('text')} style={[styles.input, { height: 80 }]} multiline />

          <Pressable testID="submit-review" style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Create review</Text>
          </Pressable>
        </View>
      )}
    </Formik>
  );
};

export default ReviewForm;
