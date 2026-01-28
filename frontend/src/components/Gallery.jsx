import { useState } from "react";

export default function Gallery({ images = [], videos = [], mode = "grid" }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const items = [
    ...images.map(i => ({ type: "image", src: i.image, caption: i.caption, id: i.id })),
    ...videos.map(v => ({ type: "video", src: v.video, caption: v.caption, id: v.id })),
  ];
  if (!items || items.length === 0) return null;
  const current = items[index];
  if (mode === "slider") {
    return (
      <div className="gallery-slider">
        <div className="slider-main">
          <button className="slider-btn" onClick={() => setIndex((index - 1 + items.length) % items.length)}>‹</button>
          <div className="media no-save" onContextMenu={(e) => e.preventDefault()}>
            {current.type === "image" ? (
              <img src={current.src} alt={current.caption || ""} draggable="false" />
            ) : (
              <video
                src={current.src}
                controls
                controlsList="nodownload noplaybackrate"
                disablePictureInPicture
                style={{ width: "100%" }}
                onContextMenu={(e) => e.preventDefault()}
              />
            )}
            <div className="wm">ArchStudio</div>
          </div>
          <button className="slider-btn" onClick={() => setIndex((index + 1) % items.length)}>›</button>
        </div>
        <div className="slider-thumbs">
          {items.map((m, i) => (
            m.type === "image" ? (
              <img
                key={m.id || i}
                className={i === index ? "active" : ""}
                src={m.src}
                alt={m.caption || ""}
                draggable="false"
                onContextMenu={(e) => e.preventDefault()}
                onClick={() => setIndex(i)}
                loading="lazy"
              />
            ) : (
              <video
                key={m.id || i}
                className={i === index ? "active" : ""}
                src={m.src}
                onClick={() => setIndex(i)}
                preload="metadata"
                muted
                style={{ height: 70, borderRadius: 2 }}
                controlsList="nodownload"
                disablePictureInPicture
                onContextMenu={(e) => e.preventDefault()}
              />
            )
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="gallery">
      <div className="gallery-grid">
        {items.map((m, i) => (
          m.type === "image" ? (
            <img
              key={m.id || i}
              src={m.src}
              alt={m.caption || ""}
              draggable="false"
              onContextMenu={(e) => e.preventDefault()}
              onClick={() => { setIndex(i); setOpen(true); }}
              loading="lazy"
            />
          ) : (
            <video
              key={m.id || i}
              src={m.src}
              onClick={() => { setIndex(i); setOpen(true); }}
              preload="metadata"
              muted
              controlsList="nodownload"
              disablePictureInPicture
              onContextMenu={(e) => e.preventDefault()}
            />
          )
        ))}
      </div>
      {open && (
        <div className="lightbox" onClick={() => setOpen(false)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <div className="media no-save" onContextMenu={(e) => e.preventDefault()}>
              {current.type === "image" ? (
                <img src={current.src} alt={current.caption || ""} draggable="false" />
              ) : (
                <video
                  src={current.src}
                  controls
                  style={{ maxWidth: "80vw" }}
                  controlsList="nodownload noplaybackrate"
                  disablePictureInPicture
                  onContextMenu={(e) => e.preventDefault()}
                />
              )}
              <div className="wm">ArchStudio</div>
            </div>
            <div className="lightbox-controls">
              <button onClick={() => setIndex((index - 1 + items.length) % items.length)}>Prev</button>
              <button onClick={() => setIndex((index + 1) % items.length)}>Next</button>
              <button onClick={() => setOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
