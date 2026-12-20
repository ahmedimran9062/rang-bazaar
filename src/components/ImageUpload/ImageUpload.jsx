import { useRef, useState } from "react";
import Button from "../Button/Button";
import Icon from "../Icon/Icon";
import styles from "./ImageUpload.module.css";

const MAX_SIZE = 640; // longest side in pixels, keeps LocalStorage small
const MAX_FILE_MB = 5;

// Shrinks a picked photo and turns it into a small text string we can keep in LocalStorage
function shrink(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, MAX_SIZE / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("That file could not be read as a picture."));
    };
    img.src = url;
  });
}

// Pick or drop a picture. value is the saved picture (or empty), onChange gets the new one.
export default function ImageUpload({ value, onChange, label = "Product image" }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleFile(file) {
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file (JPG, PNG or WebP).");
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`Please choose a picture smaller than ${MAX_FILE_MB} MB.`);
      return;
    }
    setBusy(true);
    try {
      onChange(await shrink(file));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.wrap}>
      <span className={styles.label}>{label}</span>
      <div
        className={`${styles.drop} ${dragging ? styles.dragging : ""} ${value ? styles.has : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
      >
        {value ? (
          <img src={value} alt="Product preview" className={styles.preview} />
        ) : (
          <span className={styles.placeholder}>
            <Icon name="image" size={32} />
            <span>Drag a picture here, or choose one</span>
            <span className={styles.hint}>JPG, PNG or WebP, up to {MAX_FILE_MB} MB</span>
          </span>
        )}
        <div className={styles.buttons}>
          <Button
            variant="outline"
            size="sm"
            loading={busy}
            onClick={() => inputRef.current?.click()}
          >
            {value ? "Change picture" : "Choose picture"}
          </Button>
          {value && (
            <Button variant="ghost" size="sm" onClick={() => onChange("")}>
              Remove
            </Button>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          tabIndex={-1}
          aria-label={label}
          onChange={(e) => {
            handleFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      {error && (
        <span className={styles.error} role="alert">
          <Icon name="alert" size={16} />
          {error}
        </span>
      )}
    </div>
  );
}
