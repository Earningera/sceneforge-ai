import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

type Scene = {
  title: string;
  text: string;
  genre: string;
  tone: string;
  createdAt: string;
};

const genres = ["Action","Horror","Thriller","Romance","Comedy","Drama","Sci-Fi","Fantasy"];
const tones = ["Cinematic","Dark","Emotional","Funny","Suspenseful","Epic"];

function App() {
  const [idea, setIdea] = useState("");
  const [genre, setGenre] = useState("Thriller");
  const [tone, setTone] = useState("Cinematic");
  const [length, setLength] = useState("Medium");
  const [loading, setLoading] = useState(false);
  const [scene, setScene] = useState<Scene | null>(null);
  const [error, setError] = useState("");

  async function generate(extra = "") {
    if (!idea.trim()) {
      setError("Describe your scene first.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ idea, genre, tone, length, extra })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed.");
      setScene({
        title: data.title || "Untitled Scene",
        text: data.text || "",
        genre,
        tone,
        createdAt: new Date().toLocaleString()
      });
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function copyScene() {
    if (scene) navigator.clipboard.writeText(scene.text);
  }

  function saveScene() {
    if (!scene) return;
    const saved = JSON.parse(localStorage.getItem("sceneforge-scenes") || "[]");
    localStorage.setItem("sceneforge-scenes", JSON.stringify([scene, ...saved].slice(0, 20)));
    alert("Scene saved.");
  }

  return (
    <div className="app">
      <header className="nav">
        <div className="brand"><span>✦</span> SceneForge <b>AI</b></div>
        <div className="nav-pill">Cinematic Story Studio</div>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow">YOUR IDEA → CINEMA</div>
          <h1>Turn your idea into<br/><em>a movie scene.</em></h1>
          <p>Describe a moment. Choose your mood. Let AI write the scene.</p>
        </section>

        <section className="workspace">
          <div className="panel">
            <label>Describe your scene</label>
            <textarea
              value={idea}
              onChange={e => setIdea(e.target.value)}
              placeholder="A detective finally confronts the person who destroyed his life 20 years ago..."
            />
            <div className="examples">
              {["A hero returns home after 10 years","Two rivals meet in a train station","A stranger knocks at midnight"].map(x =>
                <button key={x} onClick={() => setIdea(x)}>{x}</button>
              )}
            </div>

            <div className="controls">
              <div><label>Genre</label><select value={genre} onChange={e=>setGenre(e.target.value)}>{genres.map(g=><option key={g}>{g}</option>)}</select></div>
              <div><label>Tone</label><select value={tone} onChange={e=>setTone(e.target.value)}>{tones.map(t=><option key={t}>{t}</option>)}</select></div>
              <div><label>Length</label><select value={length} onChange={e=>setLength(e.target.value)}>{["Short","Medium","Long"].map(t=><option key={t}>{t}</option>)}</select></div>
            </div>

            <button className="generate" onClick={()=>generate()} disabled={loading}>
              {loading ? "Writing your scene..." : "🎬 Generate Scene"}
            </button>
            {error && <div className="error">{error}</div>}
          </div>

          <div className="output">
            {!scene && !loading && (
              <div className="empty">
                <div className="film">◉</div>
                <h2>Your scene will appear here</h2>
                <p>Give SceneForge an idea and watch it become cinema.</p>
              </div>
            )}
            {loading && <div className="empty"><div className="spinner"></div><h2>Rolling camera...</h2><p>SceneForge is writing your scene.</p></div>}
            {scene && !loading && (
              <article className="scene">
                <div className="scene-meta">{scene.genre.toUpperCase()} · {scene.tone.toUpperCase()}</div>
                <h2>{scene.title}</h2>
                <div className="screenplay">{scene.text}</div>
                <div className="actions">
                  <button onClick={()=>generate("Continue the scene naturally.")}>Continue Scene</button>
                  <button onClick={()=>generate("Add a surprising plot twist.")}>😱 Plot Twist</button>
                  <button onClick={()=>generate("Make the scene more intense and cinematic.")}>🔥 More Intense</button>
                  <button onClick={()=>generate("Rewrite the scene with stronger emotion.")}>💔 More Emotional</button>
                  <button onClick={copyScene}>Copy</button>
                  <button onClick={saveScene}>Save</button>
                </div>
              </article>
            )}
          </div>
        </section>
      </main>
      <footer>SceneForge AI · Your next scene starts with one idea.</footer>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);