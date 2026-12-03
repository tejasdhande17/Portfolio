import React from "react";
import { Download, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DocumentActionProps {
  fileName: string;
  label?: string;
  mode?: "view" | "download";
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
  className?: string;
}

export const DocumentActionButton: React.FC<DocumentActionProps> = ({
  fileName,
  label,
  mode = "view",
  variant = "outline",
  size = "sm",
  className,
}) => {
  const filePath = `/assets/${fileName}`;

  if (mode === "download") {
    return (
      <a href={filePath} download={fileName} className="inline-block">
        <Button variant={variant} size={size} className={className} type="button">
          <Download className="h-4 w-4" />
          <span>{label || "Download PDF"}</span>
        </Button>
      </a>
    );
  }

  return (
    <a
      href={filePath}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block"
    >
      <Button variant={variant} size={size} className={className} type="button">
        <ExternalLink className="h-4 w-4" />
        <span>{label || "View Document"}</span>
      </Button>
    </a>
  );
};
