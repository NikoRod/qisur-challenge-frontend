import React, { useState, useEffect } from "react";

interface ImageUploaderProps {
  onChange: (fileUrl: string) => void;
  initialImage?: string;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onChange, initialImage }) => {
  const [preview, setPreview] = useState<string | null>(initialImage ?? null);

  useEffect(() => {
    if (initialImage) setPreview(initialImage);
  }, [initialImage]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      onChange(url);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onChange("");
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="block mb-1 font-medium text-gray-900 dark:text-gray-100">Imagen del producto</label>

      {preview ? (
        <div className="relative w-32 h-32 border rounded-lg overflow-hidden">
          <img src={preview} alt="Vista previa" className="object-cover w-full h-full" />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-1 right-1 bg-(--color-primary) text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-indigo-700"
          >
            ✕
          </button>
        </div>
      ) : (
        <label
          htmlFor="file-upload"
          className="border-2 border-dashed border-white rounded-lg p-4 text-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            id="file-upload"
          />
          <span className="text-indigo-600 dark:text-indigo-400">
            Seleccionar imagen
          </span>
        </label>
      )}
    </div>
  );
};

export default ImageUploader;
