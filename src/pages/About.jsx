import SkillsSection from "../components/SkillsSection.jsx";
import InternshipCallout from "../components/InternshipCallout.jsx";
import LeadershipSection from "../components/LeadershipSection.jsx";
import selfie from "../assets/selfieNaturePicture.jpg";

export default function About() {
  return (
    <>
      <section className="page-hero">
        <h1>
          About <span className="accent">Me</span>
        </h1>
      </section>

      <section className="section about-bio">
        <img src={selfie} alt="Sarvin outside at a harbour" className="about-photo" />
        <p>
          I'm Sarvin, a student developer. I build tools I end up using
          myself: a planner that pulls my Schoology grades, an AI assistant
          that can drive my PC, a remote-desktop app, and small language
          models I fine-tune and publish on Hugging Face. My web apps run on
          Firebase and Cloudflare Workers, my hardware runs on ESP32s, and my
          games run in Godot 4.
        </p>
        <p>
          Away from the keyboard I'm a Star Scout working toward Eagle, and I
          play piano. I learn by building, so most projects here started
          because I wanted the tool for myself and figured out the stack along
          the way.
        </p>
      </section>

      <SkillsSection />
      <InternshipCallout />
      <LeadershipSection />
    </>
  );
}
