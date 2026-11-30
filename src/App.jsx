import { useState } from 'react'
import './App.css'

function App() {
  const [skills, setSkills] = useState([
    { name: 'Web Development', category: 'Technology', icon: '💻' },
    { name: 'Graphic Design', category: 'Design', icon: '🎨' },
    { name: 'Photography', category: 'Creative', icon: '📸' },
    { name: 'Digital Marketing', category: 'Business', icon: '📈' },
    { name: 'Video Editing', category: 'Creative', icon: '🎬' },
    { name: 'Public Speaking', category: 'Personal Growth', icon: '🎤' },
  ])

  const [search, setSearch] = useState('')
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filteredSkills = skills.filter(skill =>
    skill.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <nav className="navbar">
        <h1>SkillSwap <span>✨</span></h1>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#skills">Explore Skills</a>
          <a href="#about">About</a>
        </div>
        <button className="login-btn">Login</button>
      </nav>

      <section className="hero" id="home">
        <p className="tagline">LEARN TOGETHER • GROW TOGETHER</p>
        <h2>Exchange Skills.<br />
          <span>Unlock Potential.</span>
        </h2>
        <p className="hero-text">
          Share what you know, learn what you love.
          Connect with people and exchange skills for free.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search for a skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>Search</button>
        </div>

        <div className="hero-buttons">
          <button className="primary-btn"
            onClick={() => document.getElementById('skills').scrollIntoView()}>
            Explore Skills
          </button>
          <button className="secondary-btn">Share Your Skill</button>
        </div>
      </section>

      <section className="skills-section" id="skills">
        <h2>Explore Skills</h2>
        <p>Find something new to learn today</p>

        <div className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <p>{skill.category}</p>
              <button
                   className="card-btn"
                   onClick={() => setSelectedSkill(skill)}
                  >
                    Learn More →
              </button>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <p>No skills found. Try another search.</p>
        )}
      </section>

      <section className="about-section" id="about">
        <h2>How SkillSwap Works</h2>
        <div className="steps">
          <div className="step">
            <span>01</span>
            <h3>Share</h3>
            <p>Teach a skill you're good at.</p>
          </div>
          <div className="step">
            <span>02</span>
            <h3>Discover</h3>
            <p>Find skills you want to learn.</p>
          </div>
          <div className="step">
            <span>03</span>
            <h3>Connect</h3>
            <p>Meet people and exchange knowledge.</p>
          </div>
        </div>
      </section>

      <footer>
        <h2>SkillSwap ✨</h2>
        <p>Skills grow when shared.</p>
        <p>© 2026 SkillSwap</p>
      </footer>
      {selectedSkill && (
  <div className="skill-modal">
    <div className="skill-modal-content">
      <button onClick={() => setSelectedSkill(null)}>
        ✕
      </button>
      <h2>{selectedSkill.name}</h2>
      <p>Category: {selectedSkill.category}</p>
      <p>Start learning and improve your skills!</p>
    </div>
  </div>
)}
    </div>
  )
}

export default App