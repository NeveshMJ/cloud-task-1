import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Welcome to Study Platform</h1>
        <p>Learn from the best courses and enhance your skills</p>
        <div className="home-buttons">
          <Link to="/login" className="btn-primary">
            User Login
          </Link>
          <Link to="/signup" className="btn-secondary">
            Sign Up
          </Link>
        </div>
      </div>

      <div className="home-features">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">📚</span>
            <h3>Extensive Courses</h3>
            <p>Access a wide variety of courses across different subjects</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">👥</span>
            <h3>Community Learning</h3>
            <p>Learn with thousands of students from around the world</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📈</span>
            <h3>Track Progress</h3>
            <p>Monitor your learning progress and achievements</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎓</span>
            <h3>Expert Instructors</h3>
            <p>Learn from industry experts and professionals</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
