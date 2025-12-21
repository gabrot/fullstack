const React = require('react');

const View = ({ children, ...props }) => React.createElement('div', props, children);
const Text = ({ children, ...props }) => React.createElement('span', props, children);
const FlatList = ({ data, renderItem }) => React.createElement('div', null, data.map((item) => renderItem({ item })));
const StyleSheet = { create: (s) => s };

module.exports = { View, Text, FlatList, StyleSheet };
