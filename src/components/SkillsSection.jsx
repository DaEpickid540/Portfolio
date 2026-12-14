import "./SkillsSection.css";

const skillGroups = [
  {
    label: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "C++ (Arduino)", "GDScript", "HTML/CSS"],
  },
  {
    label: "Frontend",
    skills: ["React", "Vite", "Three.js", "Electron"],
  },
  {
    label: "Backend and cloud",
    skills: [
      "Node.js / Express",
      "Firebase: Auth, Firestore, RTDB, Hosting, security rules",
      "Cloudflare Workers and KV",
      "Flask, FastAPI",
      "WebRTC",
    ],
  },
  {
    label: "AI / ML",
    skills: [
      "LoRA fine-tuning (PEFT, Unsloth)",
      "Publishing to Hugging Face",
      "Ollama and local models",
      "RAG and embeddings",
      "MCP servers",
      "In-browser Whisper and TTS",
    ],
  },
  {
    label: "Hardware",
    skills: ["ESP32", "Arduino", "Raspberry Pi", "BLE HID", "Soldering"],
  },
  {
    label: "Tools",
    skills: ["Git / GitHub Actions", "Godot 4", "Playwright", "Firebase emulator tests", "PowerShell", "PC building"],
  },
];

export default function SkillsSection() {
  return (
    <section className="skills">
      <h2 className="accent section-title">Skills</h2>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.label}>
            <h3>{group.label}</h3>
            <ul>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
