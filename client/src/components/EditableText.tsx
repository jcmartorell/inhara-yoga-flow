import { useState, useEffect, useRef } from "react";
import { useAdmin } from "./AdminProvider";
import { Pencil } from "lucide-react";

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  as?: "p" | "h1" | "h2" | "h3" | "span" | "div";
  multiline?: boolean;
}

export function EditableText({
  value,
  onChange,
  className = "",
  as: Component = "span",
  multiline = false,
}: EditableTextProps) {
  const { isEditing } = useAdmin();
  const [localValue, setLocalValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement | HTMLInputElement>(null);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleBlur = () => {
    setIsFocused(false);
    if (localValue !== value) {
      onChange(localValue);
    }
  };

  if (!isEditing) {
    return <Component className={className}>{value}</Component>;
  }

  if (isFocused) {
    if (multiline) {
      return (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          value={localValue}
          onChange={(e) => setLocalValue(e.target.value)}
          onBlur={handleBlur}
          className={`${className} bg-accent/50 border border-primary/30 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none w-full min-h-[100px]`}
          autoFocus
        />
      );
    }
    return (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={(e) => e.key === "Enter" && handleBlur()}
        className={`${className} bg-accent/50 border border-primary/30 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary/50`}
        autoFocus
      />
    );
  }

  return (
    <Component
      className={`${className} relative cursor-pointer group`}
      onClick={() => setIsFocused(true)}
    >
      {value}
      <Pencil className="inline-block ml-2 h-4 w-4 opacity-0 group-hover:opacity-70 transition-opacity text-primary" />
    </Component>
  );
}
