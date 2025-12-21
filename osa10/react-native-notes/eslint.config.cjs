module.exports = {
  plugins: {
    react: require('eslint-plugin-react'),
    'react-native': require('eslint-plugin-react-native'),
    jest: require('eslint-plugin-jest'),
  },
  languageOptions: {
    parser: require('@babel/eslint-parser'),
    parserOptions: {
      requireConfigFile: false,
      ecmaVersion: 2021,
      sourceType: 'module',
      ecmaFeatures: { jsx: true },
    },
  },
  rules: {
    'react/prop-types': 'off',
    'react/react-in-jsx-scope': 'off',
  },
  ignores: ['node_modules/**'],
};
