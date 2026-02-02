import React, { useState } from "react";

function calculateTotal(cart) {
  return cart.reduce((s, v) => s + (Number(v.price) || 0), 0);
}

export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("store");

  const [artists] = useState([
    { id: 1, name: "Hermelindo Real", genre: "Gospel" },
    { id: 2, name: "DJ Kamba", genre: "Gospel" },
  ]);

  const [songs, setSongs] = useState([
    { id: 1, title: "Canção da Esperança", artist: "Hermelindo Real", price: 500 },
    { id: 2, title: "Luz de Angola", artist: "DJ Kamba", price: 700 },
  ]);

  const [cart, setCart] = useState([]);
  const [upload, setUpload] = useState({ title: "", artist: "", price: "" });

  const total = calculateTotal(cart);

  const login = () => setUser({ name: "Artista COMUS" });
  const logout = () => setUser(null);

  const addSong = () => {
    if (!upload.title || !upload.artist || !upload.price) return;
    setSongs([...songs, { ...upload, id: Date.now(), price: Number(upload.price) }]);
    setUpload({ title: "", artist: "", price: "" });
    setView("store");
  };

  return (
    <div style={{ maxWidth: 800, margin: "auto", padding: 20, fontFamily: "sans-serif" }}>
      <h1>🎧 COMUS</h1>
      <p>Plataforma nacional de venda de músicas gospel angolanas</p>

      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => setView("store")}>Loja</button>
        <button onClick={() => setView("artists")}>Artistas</button>
        <button onClick={() => setView("upload")}>Upload</button>
        {!user ? <button onClick={login}>Login</button> : <button onClick={logout}>Sair</button>}
      </div>

      <hr />

      {view === "store" && (
        <>
          {songs.map((song) => (
            <div key={song.id} style={{ border: "1px solid #ccc", padding: 10, marginTop: 10 }}>
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
              <p>{song.price} Kz</p>
              <button onClick={() => setCart([...cart, song])}>Adicionar</button>
            </div>
          ))}

          <h3>🛒 Carrinho</h3>
          {cart.map((c, i) => (
            <p key={i}>{c.title} - {c.price} Kz</p>
          ))}
          <strong>Total: {total} Kz</strong>
        </>
      )}

      {view === "artists" && (
        <>
          <h2>🎤 Artistas</h2>
          {artists.map((a) => (
            <p key={a.id}>{a.name} ({a.genre})</p>
          ))}
        </>
      )}

      {view === "upload" && (
        <>
          <h2>📤 Upload</h2>
          {!user && <p>Faça login para enviar músicas.</p>}
          {user && (
            <>
              <input placeholder="Título" value={upload.title} onChange={(e) => setUpload({ ...upload, title: e.target.value })} />
              <br />
              <input placeholder="Artista" value={upload.artist} onChange={(e) => setUpload({ ...upload, artist: e.target.value })} />
              <br />
              <input placeholder="Preço Kz" value={upload.price} onChange={(e) => setUpload({ ...upload, price: e.target.value })} />
              <br />
              <button onClick={addSong}>Publicar</button>
            </>
          )}
        </>
      )}
    </div>
  );
}
