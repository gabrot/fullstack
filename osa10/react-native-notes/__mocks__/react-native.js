const React = require('react');

const View = ({ children, ...props }) => React.createElement('div', props, children);
const Text = ({ children, ...props }) => React.createElement('span', props, children);
const Pressable = ({ children, onPress, ...props }) => React.createElement('button', { ...props, onClick: onPress }, children);
const Image = ({ source, ...props }) => React.createElement('img', { src: source && source.uri, alt: '', ...props });
const ScrollView = ({ children, ...props }) => React.createElement('div', props, children);
const TextInput = ({ value, onChangeText, placeholder, secureTextEntry, ...props }) => React.createElement('input', { value: value || '', placeholder, type: secureTextEntry ? 'password' : 'text', onChange: (e) => onChangeText && onChangeText(e.target.value), ...props });
const FlatList = ({ data, renderItem, keyExtractor }) => React.createElement('div', null, data.map((item) => React.createElement('div', { key: (keyExtractor && keyExtractor(item)) || item.id }, renderItem({ item }))));
const StyleSheet = { create: (s) => s };

module.exports = { View, Text, Pressable, Image, ScrollView, TextInput, FlatList, StyleSheet };
