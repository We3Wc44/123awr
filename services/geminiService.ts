
import { GoogleGenAI, Type } from "@google/genai";
import { Song } from '../types';

// IMPORTANT: Do NOT commit your API key to a public repository.
// For this project, it's assumed to be set in the environment.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this example, we'll throw an error to make it clear.
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: {
        type: Type.STRING,
        description: 'The creative and catchy title of the song.',
      },
      artist: {
        type: Type.STRING,
        description: 'The name of the fictional artist or band.',
      },
      genre: {
        type: Type.STRING,
        description: 'The specific genre or sub-genre of the music.',
      },
    },
    required: ['title', 'artist', 'genre'],
  },
};

export async function searchMusic(query: string): Promise<Song[]> {
  const prompt = `
    You are an advanced AI music scout. Your task is to find and curate a list of music based on a user's query.
    The music you suggest should be fictional but sound plausible and interesting.
    For the user query "${query}", generate a list of 5 unique songs.
    Each song must have a title, artist, and genre. The results should be creative and align with the user's request.
    Do not repeat songs or artists.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const songsWithoutArt: Omit<Song, 'albumArtUrl'>[] = JSON.parse(jsonText);

    // Add a unique, random album art URL to each song
    const songsWithArt: Song[] = songsWithoutArt.map((song, index) => ({
      ...song,
      albumArtUrl: `https://picsum.photos/seed/${encodeURIComponent(song.title + index)}/500/500`,
    }));

    return songsWithArt;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to communicate with the AI Music Scout.");
  }
}
