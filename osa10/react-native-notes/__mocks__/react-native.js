const React = require('react');

const View = ({ children, ...props }) => React.createElement('div', props, children);
const Text = ({ children, ...props }) => React.createElement('span', props, children);
const Pressable = ({ children, onPress, ...props }) => React.createElement('button', { ...props, onClick: onPress }, children);
const Image = ({ source, ...props }) => React.createElement('img', { src: source && source.uri, alt: '', ...props });
const FlatList = ({ data, renderItem, keyExtractor }) => React.createElement('div', null, data.map((item) => React.createElement('div', { key: (keyExtractor && keyExtractor(item)) || item.id }, renderItem({ item }))));
const StyleSheet = { create: (s) => s };

module.exports = { View, Text, Pressable, Image, FlatList, StyleSheet };
