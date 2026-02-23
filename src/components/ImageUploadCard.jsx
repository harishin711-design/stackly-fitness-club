import React, { useRef, useState } from "react";

export default function ImageUploadCard() {
  const fileRef = useRef(null);
  const [url, setUrl] = useState("");
  const [likes, setLikes] = useState(0);

  const onPick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setUrl(preview);
  };

  return (
    <div className="card">
      <div className="space-between">
        <h3 className="h3">Upload Progress Pic</h3>
        <button className="btn btn-ghost" onClick={() => fileRef.current?.click()}>
          Upload
        </button>
      </div>

      <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPick} />

      {!url ? (
        <div className="upload-box" onClick={() => fileRef.current?.click()}>
          Click to upload image
        </div>
      ) : (
        <>
          <img className="upload-img" src={url} alt="preview" />
          <div className="actions">
            <button className="btn btn-secondary" onClick={() => setLikes((l) => l + 1)}>
              ❤️ Like {likes}
            </button>
            <button className="btn btn-secondary">💬 Comment</button>
            <button className="btn btn-secondary">🔗 Share</button>
          </div>
        </>
      )}
    </div>
  );
}