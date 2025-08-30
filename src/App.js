import React, { Component } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import News from './components/News';

export default class App extends Component {
  render() {
    return (
      <Router>
        <div>
          <NavBar />
          <Routes>
            <Route path="/" element={<News key="general" category="general" />} />
            <Route path="/business" element={<News key="business" category="business" />} />
            <Route path="/entertainment" element={<News key="entertainment" category="entertainment" />} />
            <Route path="/health" element={<News key="health" category="health" />} />
            <Route path="/science" element={<News key="science" category="science" />} />
            <Route path="/sports" element={<News key="sports" category="sports" />} />
            <Route path="/technology" element={<News key="technology" category="technology" />} />
          </Routes>
        </div>
      </Router>
    );
  }
}