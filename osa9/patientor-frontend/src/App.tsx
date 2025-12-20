import React from 'react';
import { Outlet } from 'react-router-dom';

const App: React.FC = () => (
  <div>
    <h1>Patientor</h1>
    <Outlet />
  </div>
);

export default App;
