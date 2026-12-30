import { useEffect, useState } from "react";
import { Footprints, Shield, Sparkles } from "lucide-react";
import { supabase } from "./lib/supabase";

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("Willkommen in Azeroth – Schritt für Schritt.");
  const [session, setSession] = useState<any>(null);
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);
  async function signIn() {
    if (!supabase) return setMessage("Bitte zuerst die Supabase-Umgebungsvariablen eintragen.");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setMessage(error?.message ?? "Erfolgreich angemeldet.");
  }
  async function signUp() {
    if (!supabase) return setMessage("Bitte zuerst die Supabase-Umgebungsvariablen eintragen.");
    const { error } = await supabase.auth.signUp({ email, password });
    setMessage(error?.message ?? "Registrierung gestartet – bitte E-Mail prüfen.");
  }
  return <main className="shell">
    <header><div className="crest">W</div><div><p className="eyebrow">DAS ABENTEUER BEGINNT ZU FUSS</p><h1>World of <em>Walkcraft</em> Forever</h1></div></header>
    <section className="hero"><p className="eyebrow">CLASSIC ARMORY · WALK TO LEVEL</p><h2>Jeder Schritt erzählt eine Geschichte.</h2><p>Sammle Schritte, gewinne Erfahrung, rüste deinen Helden aus und stelle dich den Bossen der alten Welt.</p>
      <div className="features"><article><Footprints/><b>Schritte sammeln</b><span>Dein Weg wird zu Erfahrung.</span></article><article><Shield/><b>Helden ausrüsten</b><span>Finde Beute und verbessere dein Gear.</span></article><article><Sparkles/><b>Abenteuer erleben</b><span>Dungeons, Raids und Erfolge.</span></article></div>
    </section>
    <section className="login"><h2>{session ? "Du bist angemeldet" : "Dein Abenteuer wartet"}</h2>{session ? <><p>{session.user.email}</p><button onClick={() => supabase?.auth.signOut()}>Abmelden</button></> : <><input type="email" placeholder="E-Mail" value={email} onChange={e => setEmail(e.target.value)}/><input type="password" placeholder="Passwort" value={password} onChange={e => setPassword(e.target.value)}/><div className="actions"><button onClick={signIn}>Anmelden</button><button className="secondary" onClick={signUp}>Konto erstellen</button></div></>}<small>{message}</small></section>
    <footer>WORLD OF WALKCRAFT FOREVER · COMMUNITY FAN PROJECT</footer>
  </main>;
}