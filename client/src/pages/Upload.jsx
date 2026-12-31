import { useState } from "react";

export default function Upload() {
  const [photos, setPhotos] = useState([]);

  function addPhotos(e) {
    const added = [...e.target.files].map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    setPhotos((old) => [...old, ...added]);
    e.target.value = "";
  }
  function removePhoto(url) {
  URL.revokeObjectURL(url);
  setPhotos((old) => old.filter((p) => p.url !== url));
}
const [message, setMessage] = useState("");

async function sendPhotos() {
  const form = new FormData();
  photos.forEach((p) => form.append("photos", p.file));
  setMessage("Uploading...");
  try {
    const res = await fetch("/api/uploads", { method: "POST", body: form });
    if (!res.ok) throw new Error();
    const data = await res.json();
    setMessage(`Server received ${data.received.length} photos`);
  } catch {
    setMessage("Upload failed. Please try again.");
  }
}

  return (
    <main>
      <h2>Upload bills</h2>
      <label style={{ display: "block", maxWidth: 360, margin: "0 auto", padding: "32px 16px",
  background: "#14563f", color: "#fff", borderRadius: 14, fontSize: 24, cursor: "pointer" }}>
  📷 Add bill photos
  <input type="file" accept="image/*" multiple onChange={addPhotos} hidden />
</label>
      <p>{photos.length} photos selected</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {photos.map((p) => (
  <div key={p.url}>
    <img src={p.url} alt={p.file.name} width="150" />
    <br />
    <button onClick={() => removePhoto(p.url)}>Remove</button>
  </div>
))}
      </div>
     <button onClick={sendPhotos} disabled={photos.length === 0}
  style={{ fontSize: 22, padding: "16px 48px", marginTop: 16 }}>
  Upload {photos.length} bills
</button>
<p>{message}</p>
    </main>
  );
}