import { Link } from "react-router-dom";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <p className="hero-kicker">Student developer</p>
      <h1>
        I build and ship <span className="accent">real projects</span>
      </h1>
      <p className="hero-sub">
        AI agents, ESP32 hardware, Godot games, and Firebase web apps. Most of
        them are live, and the links are below.
      </p>
      <div className="hero-actions">
        <Link to="/projects" className="btn btn-primary">
          View Projects
        </Link>
        <a href="#contact" className="btn btn-outline">
          Get In Touch
        </a>
      </div>
    </section>
  );
}
