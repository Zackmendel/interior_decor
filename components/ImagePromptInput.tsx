"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Wand2 } from "lucide-react";
import { Input } from "./ui/input";

interface ImagePromptInputProps {
  onSubmit: (prompt: string) => void;
  isEditing: boolean;
  isLoading: boolean;
}

export function ImagePromptInput({
  onSubmit,
  isEditing,
  isLoading,
}: ImagePromptInputProps) {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onSubmit(prompt.trim());
      setPrompt("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg">
      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">
          {isEditing
            ? "Refine your interior design"
            : "Describe your room transformation"}
        </p>
        {isEditing && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-muted-foreground">
            <div className="bg-secondary/50 rounded p-2">
              <strong>Colors:</strong> &quot;Change walls to sage green&quot;
            </div>
            <div className="bg-secondary/50 rounded p-2">
              <strong>Furniture:</strong> &quot;Add a cozy reading chair&quot;
            </div>
            <div className="bg-secondary/50 rounded p-2">
              <strong>Lighting:</strong> &quot;Add warm ambient lighting&quot;
            </div>
          </div>
        )}
      </div>

      <Input
        id="prompt"
        className="border-secondary"
        placeholder={
          isEditing
            ? "Example: Change the sofa to navy blue velvet, add gold accent pillows, and include a large fiddle leaf fig plant in the corner..."
            : "Example: Transform this living room into a modern Scandinavian style with light wood furniture and cozy textures..."
        }
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <Button
        type="submit"
        disabled={!prompt.trim() || isLoading}
        className="w-full bg-primary hover:bg-primary/90"
      >
        <Wand2 className="w-4 h-4 mr-2" />
        {isEditing ? "Refine Design" : "Transform Space"}
      </Button>
    </form>
  );
}
