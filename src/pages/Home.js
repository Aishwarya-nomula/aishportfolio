import React from "react";
import profile from "../assets/Nomula_Aishwarya_2552027.jpg";

function Home() {
  return (
    <section className="hero">
      <img src={profile} alt="Profile" className="profile-img" />
      <h1>Hi, I'm John Doe</h1>
      <p>Frontend Developer | React Enthusiast</p>
      <a href="/projects">View My Work</a>
    </section>
  );
}

export default Home;