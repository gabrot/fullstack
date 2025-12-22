import React from 'react';
import AppBar from '../AppBar';

describe('AppBar', () => {
  it('is a component', () => {
    expect(typeof AppBar).toBe('function');
  });

  it('shows sign-in when not signed in and sign-out when signed in', () => {
    const renderer = require('react-test-renderer');

    const tree1 = renderer.create(<AppBar onSelect={() => {}} isSignedIn={false} />).toJSON();
    const json1 = JSON.stringify(tree1);
    expect(json1).toContain('Sign in');
    expect(json1).not.toContain('Sign out');

    const tree2 = renderer.create(<AppBar onSelect={() => {}} isSignedIn={true} />).toJSON();
    const json2 = JSON.stringify(tree2);
    expect(json2).toContain('Sign out');
    expect(json2).not.toContain('Sign in');
    expect(json2).toContain('My reviews');
  });
});
