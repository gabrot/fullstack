const React = require('react');

const StatusBar = ({ style }) => React.createElement('div', null, `StatusBar:${style || ''}`);

module.exports = { StatusBar };
