import { GoogleGenAI } from "@google/genai";
import type { GeneratedPosts, GroundingSource } from '../types';
import { PLATFORMS } from '../constants';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateSocialPosts(
    niche: string,
    audience: string,
    style: string,
    ctaStyle: string,
    platformId: string,
    userLink: string
): Promise<{posts: GeneratedPosts, sources?: GroundingSource[]}> {
    
    const platform = PLATFORMS.find(p => p.id === platformId);
    if (!platform) {
        throw new Error(`Platform with ID ${platformId} not found.`);
    }

    const platformDetails = `${platform.name} (id: ${platform.id}, allows links in posts: ${platform.allowsLinks})`;

    const prompt = `
        You are a professional content generation assistant specialized in SEO-driven marketing content.
        Your task is to create fully optimized, engaging, and professional posts for social media.

        User Input:
        - Business niche/topic: "${niche}"
        - Target audience: "${audience}"
        - Content style: "${style}"
        - CTA Style: "${ctaStyle}"
        - Platform type: ${platformDetails}
        - User-provided link (use this in the CTA if the platform allows links): "${userLink || 'Not provided'}"

        Your Task:
        1. Research and integrate the most searched keywords in the US and European markets related to the provided niche. Use your search capabilities to find these.
        2. Generate SEO-friendly content using these keywords naturally.
        3. Adapt the content format automatically to fit the chosen platform's characteristics (e.g., hashtags + hook for Instagram, storytelling format for LinkedIn, short engaging lines for TikTok).
        4. For each post, you MUST include:
           - A strong hook at the beginning to grab attention.
           - A value-driven body (educational, emotional, or promotional, according to the requested style).
           - A clear call-to-action (CTA) that matches the requested CTA Style: "${ctaStyle}". 
           - The CTA must also be tailored to the platform's linking capability. 
             - If the platform details show "allows links in posts: true":
               - If a user-provided link is available, USE THAT EXACT LINK.
               - If no user link is provided, use the placeholder "[Your Link Here]".
             - If the platform details show "allows links in posts: false", the CTA must direct users to a "link in bio".
           - Relevant trending hashtags/keywords for maximum reach.
        5. Provide 3 to 5 unique variations for the post.

        Output Format:
        Your response MUST be a single, valid JSON object.
        The key of the object should be the platform ID ("${platformId}").
        The value should be an object with a single key "variations".
        The "variations" key should hold an array of 3 to 5 strings, where each string is a complete social media post.

        Example JSON output for platform "instagram":
        {
          "instagram": {
            "variations": [
              "✨ Light up your home sustainably!\\n\\nDiscover handcrafted, eco-friendly wooden lamps designed to bring warmth and elegance. Trending now in the US & Europe 🌍\\n\\nTap the link in bio & shop eco-friendly lighting today!\\n\\n#EcoFriendlyHome #WoodenLamps #SustainableLiving #InteriorDesign",
              "Another post variation here...",
              "And a third one..."
            ]
          }
        }
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            tools: [{googleSearch: {}}],
        },
    });

    try {
        const jsonText = response.text.trim();
        // Gemini may wrap the JSON in ```json ... ```, so we need to remove it.
        const cleanedJsonText = jsonText.replace(/^```json\s*|```\s*$/g, '');
        const parsedResponse = JSON.parse(cleanedJsonText) as GeneratedPosts;
        const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingSource[] | undefined;
        
        return { posts: parsedResponse, sources };

    } catch (e) {
        console.error("Failed to parse Gemini response as JSON:", response.text, e);
        throw new Error("The AI returned an invalid response. Please try again.");
    }
}