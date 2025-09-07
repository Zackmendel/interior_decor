"use client";

import { Card, CardContent } from "@/components/ui/card";

interface StyleSelectorProps {
  onStyleSelect: (style: string, description: string) => void;
  selectedStyle: string | null;
}

export const interiorStyles = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean lines, minimalist furniture, neutral colors, and open spaces with contemporary design elements",
    prompt: "Transform this room into a modern interior design with clean lines, minimalist furniture, neutral color palette, sleek surfaces, and contemporary lighting"
  },
  {
    id: "bohemian",
    name: "Bohemian",
    description: "Rich textures, warm colors, eclectic patterns, plants, and artistic elements",
    prompt: "Transform this room into a bohemian interior design with rich textures, warm earthy colors, eclectic patterns, macrame, plants, vintage rugs, and artistic decorative elements"
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Ultra-clean, functional furniture, white and light colors, maximum space utilization",
    prompt: "Transform this room into a minimalist interior design with ultra-clean aesthetics, functional furniture, white and light color scheme, maximum open space, and minimal decorative elements"
  },
  {
    id: "scandinavian",
    name: "Scandinavian",
    description: "Light woods, cozy textiles, natural light, hygge atmosphere, and functional design",
    prompt: "Transform this room into a Scandinavian interior design with light wood furniture, cozy textiles, natural light, white and light colors, hygge atmosphere, and functional Nordic design"
  },
  {
    id: "industrial",
    name: "Industrial",
    description: "Exposed brick, metal fixtures, raw materials, and urban loft aesthetic",
    prompt: "Transform this room into an industrial interior design with exposed brick walls, metal fixtures, raw materials, concrete elements, Edison bulb lighting, and urban loft aesthetic"
  },
  {
    id: "rustic",
    name: "Rustic",
    description: "Natural wood, stone elements, warm colors, and countryside charm",
    prompt: "Transform this room into a rustic interior design with natural wood furniture, stone elements, warm earth tones, cozy textures, and countryside farmhouse charm"
  },
  {
    id: "luxury",
    name: "Luxury",
    description: "High-end materials, elegant furniture, rich colors, and sophisticated details",
    prompt: "Transform this room into a luxury interior design with high-end materials, elegant furniture, rich color palette, sophisticated details, premium finishes, and opulent decorative elements"
  },
  {
    id: "midcentury",
    name: "Mid-Century",
    description: "Retro furniture, bold colors, geometric patterns, and 1950s-60s aesthetic",
    prompt: "Transform this room into a mid-century modern interior design with retro furniture, bold accent colors, geometric patterns, walnut wood, and authentic 1950s-60s aesthetic"
  }
];

export function StyleSelector({ onStyleSelect, selectedStyle }: StyleSelectorProps) {
  const handleStyleClick = (style: typeof interiorStyles[0]) => {
    onStyleSelect(style.id, style.prompt);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-foreground">Choose Your Interior Style</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {interiorStyles.map((style) => (
          <Card
            key={style.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedStyle === style.id
                ? "ring-2 ring-primary shadow-md bg-primary/5"
                : "hover:bg-secondary/50"
            }`}
            onClick={() => handleStyleClick(style)}
          >
            <CardContent className="p-4 text-center">
              <h4 className="font-medium text-sm mb-2">{style.name}</h4>
              <p className="text-xs text-muted-foreground line-clamp-3">
                {style.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
