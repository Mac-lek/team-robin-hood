import { useEffect, useRef, useState } from "react";
import { FiX, FiUpload, FiImage } from "react-icons/fi";
import Cropper from "react-easy-crop";

const CATEGORIES = ["Economy", "Family", "Business", "Lifestyle", "Luxury"];


export default function AddCarModal({ isOpen, onClose, onSubmit }) {
  const [make, setMake] = useState("");
  const [category, setCategory] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const dialogRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setMake("");
      setCategory("");
      setFile(null);
      setPreview("");
      setSubmitting(false);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
      setCroppedAreaPixels(null);
      return;
    }
    setTimeout(() => dialogRef.current?.focus(), 0);
  }, [isOpen]);

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const onCropComplete = (_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  };

  async function getCroppedImg(imageSrc, cropPixels) {
    const image = await new Promise((resolve, reject) => {
      const img = new Image();
      img.addEventListener("load", () => resolve(img));
      img.addEventListener("error", (e) => reject(e));
      img.src = imageSrc;
      img.crossOrigin = "anonymous";
    });

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(cropPixels.width * pixelRatio));
    canvas.height = Math.max(1, Math.floor(cropPixels.height * pixelRatio));
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.imageSmoothingQuality = "high";

    ctx.drawImage(
      image,
      cropPixels.x,
      cropPixels.y,
      cropPixels.width,
      cropPixels.height,
      0,
      0,
      cropPixels.width,
      cropPixels.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), "image/jpeg", 0.92);
    });
  }

  const canSubmit = make.trim() && category && !!file && !submitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitting(true);
    let imageBlob = null;
    try {
      if (preview && croppedAreaPixels) {
        imageBlob = await getCroppedImg(preview, croppedAreaPixels);
      }
    } catch {
      imageBlob = file || null;
    }
    const payload = { make: make.trim(), category, image: imageBlob || file || null };
    try {
      await onSubmit?.(payload);
      onClose?.();
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center"
      aria-modal="true"
      role="dialog"
      aria-labelledby="addcar-title"
    >
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <form
        onSubmit={handleSubmit}
        ref={dialogRef}
        tabIndex={-1}
        className="relative z-10 w-full max-w-md rounded-2xl bg-white shadow-2xl ring-1 ring-black/10"
      >
        <header className="flex items-center justify-between px-5 py-4">
          <h3 id="addcar-title" className="text-lg font-semibold text-[#0C3B2E]">
            Add Car
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
            aria-label="Close"
          >
            <FiX size={18} />
          </button>
        </header>

        <div className="px-5 pb-5">
          <div className="flex items-center justify-between gap-2  px-3 py-2">
            <div>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full bg-[#0C3B2E] px-3 py-2 text-xs font-semibold text-white shadow hover:bg-[#0A3428]"
                aria-label="Upload image"
              >
                <FiUpload />
                Upload
              </button>
            </div>

            {preview && (
              <div className="flex flex-col">
                <div className="text-xs text-center text-gray-600">Zoom</div>
                <div className="bg-white/90 rounded-full shadow-md px-3 py-2">
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={0.05}
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="h-1 w-40 accent-[#0C3B2E]"
                    aria-label="Zoom"
                  />
                </div>
              </div>
            )}
          </div>
          <div
            className="group relative block w-full overflow-hidden rounded-xl border border-dashed border-gray-300 bg-gray-50 hover:border-[#0C3B2E]/40"
          >
            <input
              id="car-image"
              type="file"
              accept="image/*"
              ref={fileInputRef}
              className="hidden"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            {preview ? (
              <div className="relative aspect-[16/9] w-full bg-black/5">
                <Cropper
                  image={preview}
                  crop={crop}
                  zoom={zoom}
                  aspect={16 / 9}
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropComplete={onCropComplete}
                  cropShape="rect"
                  showGrid={false}
                />
                
              </div>
            ) : (
              <div className="flex aspect-[16/9] w-full items-center justify-center">
                <div className="flex flex-col items-center text-gray-500">
                  <FiImage className="mb-2" size={28} />
                  <span className="text-sm">Image Preview</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-5 mt-4">
            {/* Set Make */}
            <div>
              <input
                value={make}
                onChange={(e) => setMake(e.target.value)}
                placeholder="Make"
                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-sm placeholder-gray-400 outline-none focus:bg-white focus:ring-2 focus:ring-[#1ED3A1]"
              />
            </div>

            {/* Set Category */}
            <div>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-sm text-gray-800 outline-none focus:bg-white focus:ring-2 focus:ring-[#1ED3A1]"
              >
                <option value="" disabled>
                  Category
                </option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="px-5 pb-5">
          <button
            type="submit"
            disabled={!canSubmit}
            className="w-full rounded-full bg-[#0C3B2E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0A3428] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Adding…" : "ADD"}
          </button>
        </div>
      </form>
    </div>
  );
}
