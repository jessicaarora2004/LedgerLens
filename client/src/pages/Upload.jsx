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

  return (
    <main>
      <h2>Upload bills</h2>
      <input type="file" accept="image/*" multiple onChange={addPhotos} />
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
    </main>
  );
}