# AI Interior Designer

Transform your living spaces with AI-powered interior design using Google's Gemini 2.5 Flash Image model.

## Features

🏠 **Room Transformation**: Upload a photo of your room and instantly transform it with AI
🎨 **Style Selection**: Choose from 8 popular interior design styles:
- Modern
- Bohemian  
- Minimalist
- Scandinavian
- Industrial
- Rustic
- Luxury
- Mid-Century

✨ **Conversational Editing**: Refine your design with natural language prompts like:
- "Change the sofa to navy blue velvet"
- "Add a large potted plant in the corner"
- "Make the walls a light grey color"
- "Add more natural light coming from the window"

📱 **Modern UI**: Clean, responsive design built with Next.js and Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- Google AI Studio API key

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd interior_decor
```

2. Install dependencies:
```bash
npm install
```

3. Set up your Gemini API key:
   - Get an API key from [Google AI Studio](https://aistudio.google.com/)
   - Create a `.env.local` file in the root directory:
   ```bash
   GEMINI_API_KEY=your_api_key_here
   ```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

1. **Upload Your Room Photo**: Drag and drop or click to upload a well-lit photo of your room
2. **Choose a Style**: Select from 8 interior design styles to get started
3. **Let AI Transform**: Watch as Gemini 2.5 transforms your space
4. **Refine with Prompts**: Use natural language to make specific changes
5. **Download Results**: Save your transformed room designs

## Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **AI**: Google Gemini 2.5 Flash Image (Nano Banana)
- **Deployment Ready**: Vercel, Docker

## Tips for Best Results

- Use well-lit, clear photos of your room
- Include the full room view when possible
- Try different styles to see various transformations
- Be specific in your refinement prompts
- Experiment with colors, furniture, and lighting changes

## API Reference

The app uses Google's Gemini 2.5 Flash Image model (`gemini-2.5-flash-image-preview`) for:
- Initial room style transformations
- Conversational image editing
- Multi-modal input processing (text + image)

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is licensed under the MIT License - see the LICENSE file for details.