import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import imageLibrary from "../../data/image-library.json";

export const ImageEditingContext = createContext({ password: "", disabled: false, onBusyChange: () => {} });

async function prepareImage(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Choose a JPG, PNG or WebP image.");
  }
  if (file.size > 12 * 1024 * 1024) throw new Error("Choose an image smaller than 12 MB.");
  const source = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = source;
    await image.decode();
    const canvas = document.createElement("canvas");
    let scale = Math.min(1, 1920 / Math.max(image.naturalWidth, image.naturalHeight));
    let blob;
    for (let attempt = 0; attempt < 4; attempt += 1) {
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.85));
      if (!blob) throw new Error("This image could not be processed. Try another file.");
      if (blob.size <= 800 * 1024) break;
      scale *= 0.75;
    }
    if (blob.size > 800 * 1024) throw new Error("This image is too large. Choose a smaller image.");
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(",")[1]);
      reader.onerror = () => reject(new Error("The image could not be read."));
      reader.readAsDataURL(blob);
    });
    return { name: file.name, type: blob.type, data };
  } finally {
    URL.revokeObjectURL(source);
  }
}

function ImageChooser({ label, value, onChange, onClose }) {
  const { password, onBusyChange } = useContext(ImageEditingContext);
  const dialog = useRef(null);
  const titleId = useId();
  const searchId = useId();
  const [images, setImages] = useState(imageLibrary);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [libraryError, setLibraryError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dialog.current.showModal();
    const controller = new AbortController();
    fetch("/api/images", { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error();
        const result = await response.json();
        setImages([...result.images, ...imageLibrary]);
      })
      .catch((error) => {
        if (error.name !== "AbortError") setLibraryError("Uploaded images could not be loaded. You can still choose an existing site image.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, []);

  const upload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    onBusyChange(1);
    try {
      const payload = await prepareImage(file);
      const response = await fetch("/api/images", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${password}` },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Upload failed. Try again.");
      onChange(result.image.src);
      onClose();
    } catch (error) {
      setError(error.message || "Upload failed. Try again.");
    } finally {
      setBusy(false);
      onBusyChange(-1);
    }
  };

  const visibleImages = images.filter((image) => image.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onCancel={(event) => { if (busy) event.preventDefault(); else onClose(); }}
      className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-line bg-bg text-ink p-0 backdrop:bg-deep/80"
    >
      <div className="sticky top-0 z-10 bg-bg border-b border-line p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="font-display text-xl font-bold">Choose {label.toLowerCase()}</h2>
            <p className="text-sm text-mist mt-2">Upload a photo or choose one already on the site.</p>
          </div>
          <button type="button" onClick={onClose} disabled={busy} className="min-h-11 px-3 text-sm text-mist hover:text-ink disabled:opacity-50">Close</button>
        </div>
        <label className={`btn-volt mt-5 w-full sm:w-auto ${busy ? "opacity-60" : ""}`}>
          {busy ? "Uploading image..." : "Upload image"}
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={busy} aria-label={`Upload ${label.toLowerCase()}`} className="sr-only" />
        </label>
        <p className="text-xs text-mist mt-2">JPG, PNG or WebP, up to 12 MB. Your choice appears after saving changes.</p>
        {error && <p role="alert" className="text-sm text-red-300 mt-3">{error}</p>}
        <p role="status" className="text-sm text-mist mt-3">{busy ? "Preparing and storing your image. Please wait." : loading ? "Loading uploaded images..." : libraryError}</p>
        <label htmlFor={searchId} className="block text-sm font-medium mt-4 mb-2">Search images</label>
        <input id={searchId} type="search" value={query} onChange={(event) => setQuery(event.target.value)} className="form-input-dark w-full" placeholder="Search by name" disabled={busy} />
      </div>
      <div className="p-5 sm:p-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
        {visibleImages.map((image) => (
          <button
            type="button"
            key={image.src}
            aria-label={`Use ${image.name}`}
            aria-pressed={image.src === value}
            disabled={busy}
            onClick={() => { onChange(image.src); onClose(); }}
            className={`min-w-0 text-left rounded-xl overflow-hidden border ${image.src === value ? "border-volt" : "border-line hover:border-mist"} disabled:opacity-50`}
          >
            <div className={`h-28 flex items-center justify-center p-3 ${image.src.includes("/logos/") || image.src.includes("scepto-logo") ? "bg-surface2" : "bg-paper"}`}>
              <img src={image.src} alt="" className="w-full h-full object-contain" loading="lazy" />
            </div>
            <span className="block text-sm px-3 py-3 break-words">{image.name}</span>
          </button>
        ))}
        {!visibleImages.length && <p className="col-span-full text-sm text-mist py-8">No matching images. Try another name or upload an image.</p>}
      </div>
    </dialog>
  );
}

export default function ImageField({ label, value, onChange, logo = false }) {
  const { disabled } = useContext(ImageEditingContext);
  const [open, setOpen] = useState(false);
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [value]);
  return (
    <div className="min-w-0">
      <p className="text-sm font-medium text-ink mb-3">{label}</p>
      <div className={`flex h-40 items-center justify-center rounded-xl overflow-hidden p-4 ${logo ? "bg-surface2" : "bg-paper"}`}>
        {value && !broken ? <img src={value} alt={`${label} preview`} onError={() => setBroken(true)} className="w-full h-full object-contain" /> : <p className="text-sm text-mistlight">{broken ? "Image unavailable" : "No image selected"}</p>}
      </div>
      <button type="button" onClick={() => setOpen(true)} disabled={disabled} aria-label={`Change ${label.toLowerCase()}`} className="btn-ghost text-sm mt-3 w-full sm:w-auto disabled:opacity-50">Change image</button>
      {open && <ImageChooser label={label} value={value} onChange={onChange} onClose={() => setOpen(false)} />}
    </div>
  );
}
