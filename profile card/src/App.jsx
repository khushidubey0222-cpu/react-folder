import React from 'react';
import './App.css';

const App = () => {
  const yourName = "Khushi";
  const yourAim = "Full-Stack Web Developer";
  const funFact = "I can solve a Rubik,s cube in under a minute!";

  return (
    <div className="card-container">
      <div className="profile-card">
        <h1>{yourName}</h1>
        <h2>{yourAim}</h2>
        <p>{funFact}</p>
      </div>
    </div>
  );
};

export default App;
