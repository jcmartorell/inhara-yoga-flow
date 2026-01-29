import { useState, useRef } from "react";
import { useAdmin } from "./AdminProvider";
import { useUpload } from "@/hooks/use-upload";
import { Camera, Loader2 } from "lucide-react";

interface EditableImageProps {
  src: string;
  alt: string;
  className?: string;
  onImageChange?: (newPath: string) => void;
}

export function EditableImage({ src, alt, className, onImageChange }: EditableImageProps) {
  const { isEditing } = useAdmin();
  const { uploadFile, isUploading } = useUpload({
    onSuccess: (response) => {
      if (onImageChange) {
        onImageChange(response.objectPath);
      }
    },
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);

  const handleClick = () => {
    if (isEditing && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
      
      await uploadFile(file);
    }
  };

  const displaySrc = previewSrc || src;

  if (!isEditing) {
    return <img src={displaySrc} alt={alt} className={className} />;
  }

  return (
    <div className="relative group cursor-pointer" onClick={handleClick}>
      <img src={displaySrc} alt={alt} className={className} />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
        {isUploading ? (
          <Loader2 className="h-8 w-8 text-white animate-spin" />
        ) : (
          <div className="text-white text-center">
            <Camera className="h-8 w-8 mx-auto mb-2" />
            <span className="text-sm">Cambiar imagen</span>
          </div>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
