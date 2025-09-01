// import logo from './logo.svg';
import { Routes, Route } from 'react-router';

import Home from "./components/Home";

import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" Component={Home} />
    </Routes>
  );
}

export default App;
