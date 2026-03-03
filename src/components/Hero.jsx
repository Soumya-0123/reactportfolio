import { useState } from "react";
import profile from "../assets/profile.jpg"

const Hero = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <section className={darkMode ? "hero dark" : "hero"}>
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hi, I'm Soumya 👋</h1>
          <h3>Frontend Developer | Java Developer</h3>
          <p>
            Passionate B.Tech student building modern web applications
            using React, Java and SQL.
          </p>

          <button onClick={() => setDarkMode(!darkMode)}>
            Toggle Theme
          </button>
        </div>

        <div className="hero-image">
          <img src={profile} alt="Soumya" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
