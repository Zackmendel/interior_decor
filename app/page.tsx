"use client";
import { useState } from "react";
import { ImageUpload } from "@/components/ImageUpload";
import { ImagePromptInput } from "@/components/ImagePromptInput";
import { ImageResultDisplay } from "@/components/ImageResultDisplay";
import { StyleSelector } from "@/components/StyleSelector";
import { Home, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HistoryItem } from "@/lib/types";

export default function InteriorDesignPage() {
  const [image, setImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [description, setDescription] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  const [showStyleSelector, setShowStyleSelector] = useState(false);

  const handleImageSelect = (imageData: string) => {
    setImage(imageData || null);
    // Show style selector when image is uploaded
    if (imageData) {
      setShowStyleSelector(true);
    }
  };

  const handleStyleSelect = (styleId: string, stylePrompt: string) => {
    setSelectedStyle(styleId);
    // Automatically submit the style transformation
    handlePromptSubmit(stylePrompt);
    setShowStyleSelector(false);
  };

  const handlePromptSubmit = async (prompt: string) => {
    try {
      setLoading(true);
      setError(null);

      // If we have a generated image, use that for editing, otherwise use the uploaded image
      const imageToEdit = generatedImage || image;

      // Prepare the request data as JSON
      const requestData = {
        prompt,
        image: imageToEdit,
        history: history.length > 0 ? history : undefined,
      };

      const response = await fetch("/api/image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("API Error Response:", errorData);
        const errorMessage = errorData.details 
          ? `${errorData.error}: ${errorData.details}`
          : errorData.error || "Failed to generate image";
        throw new Error(errorMessage);
      }

      const data = await response.json();

      if (data.image) {
        // Update the generated image and description
        setGeneratedImage(data.image);
        setDescription(data.description || null);

        // Update history locally - add user message
        const userMessage: HistoryItem = {
          role: "user",
          parts: [
            { text: prompt },
            ...(imageToEdit ? [{ image: imageToEdit }] : []),
          ],
        };

        // Add AI response
        const aiResponse: HistoryItem = {
          role: "model",
          parts: [
            ...(data.description ? [{ text: data.description }] : []),
            ...(data.image ? [{ image: data.image }] : []),
          ],
        };

        // Update history with both messages
        setHistory((prevHistory) => [...prevHistory, userMessage, aiResponse]);
      } else {
        setError("No image returned from API");
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred");
      console.error("Error processing request:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setGeneratedImage(null);
    setDescription(null);
    setLoading(false);
    setError(null);
    setHistory([]);
    setSelectedStyle(null);
    setShowStyleSelector(false);
  };

  // If we have a generated image, we want to edit it next time
  const currentImage = generatedImage || image;
  const isEditing = !!currentImage;

  // Get the latest image to display (always the generated image)
  const displayImage = generatedImage;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4 md:p-8">
      <div className="container mx-auto max-w-6xl">
        <Card className="w-full border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-xl">
          <CardHeader className="text-center space-y-4 pb-8">
            <div className="flex items-center justify-center gap-3">
              <Home className="w-10 h-10 text-primary" />
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                AI Interior Designer
              </CardTitle>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Transform your living spaces with AI-powered interior design. Upload a photo of your room and watch it come to life with beautiful new styles.
            </p>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              powered by Gemini 2.5 Flash Image
            </span>
          </CardHeader>
          <CardContent className="space-y-8 px-6 md:px-8">
            {error && (
              <div className="p-4 text-sm text-red-700 bg-red-100 border border-red-200 rounded-lg">
                {error}
              </div>
            )}

            {!displayImage && !loading ? (
              <div className="space-y-8">
                <ImageUpload
                  onImageSelect={handleImageSelect}
                  currentImage={currentImage}
                />
                
                {showStyleSelector && image && (
                  <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl p-6 border border-primary/20">
                    <StyleSelector
                      onStyleSelect={handleStyleSelect}
                      selectedStyle={selectedStyle}
                    />
                  </div>
                )}

                {image && !showStyleSelector && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-medium">Ready to transform your space?</h3>
                      <Button
                        variant="outline"
                        onClick={() => setShowStyleSelector(true)}
                        className="text-sm"
                      >
                        Choose Different Style
                      </Button>
                    </div>
                    <ImagePromptInput
                      onSubmit={handlePromptSubmit}
                      isEditing={isEditing}
                      isLoading={loading}
                    />
                  </div>
                )}
              </div>
            ) : loading ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <div
                  role="status"
                  className="flex items-center justify-center h-32 w-32 bg-primary/10 rounded-full animate-pulse"
                >
                  <Home className="w-12 h-12 text-primary animate-pulse" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-lg font-medium text-foreground">
                    Transforming your space...
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Our AI is working its magic to create your perfect interior design
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <ImageResultDisplay
                  imageUrl={displayImage || ""}
                  description={description}
                  onReset={handleReset}
                  conversationHistory={history}
                />
                <div className="bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 rounded-xl p-6">
                  <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary" />
                    Continue refining your design
                  </h3>
                  <ImagePromptInput
                    onSubmit={handlePromptSubmit}
                    isEditing={true}
                    isLoading={loading}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
