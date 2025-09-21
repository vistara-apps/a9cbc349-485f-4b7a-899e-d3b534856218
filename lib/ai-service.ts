import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generatePetDescription(species: string, traits: string[]): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a creative AI that generates adorable pet descriptions for a virtual pet game. Keep descriptions short, cute, and engaging."
        },
        {
          role: "user",
          content: `Create a short, adorable description for a ${species} with these traits: ${traits.join(', ')}. Make it 1-2 sentences and very cute!`
        }
      ],
      max_tokens: 100,
      temperature: 0.8,
    });

    return completion.choices[0]?.message?.content || `A wonderful ${species} with ${traits.join(' and ')} personality!`;
  } catch (error) {
    console.error('Error generating pet description:', error);
    return `A delightful ${species} with ${traits.join(' and ')} traits!`;
  }
}

export async function generateChallenge(pet: any): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a creative AI that generates fun, engaging pet care challenges. Keep them positive, achievable, and community-friendly."
        },
        {
          role: "user",
          content: `Generate a fun care challenge for ${pet.name}, a ${pet.species} with traits: ${pet.traits.join(', ')}. The challenge should be something the community can help solve with creative solutions.`
        }
      ],
      max_tokens: 150,
      temperature: 0.9,
    });

    return completion.choices[0]?.message?.content || `${pet.name} needs some special attention today!`;
  } catch (error) {
    console.error('Error generating challenge:', error);
    return `${pet.name} is looking for some fun activities to do!`;
  }
}

export async function generateSolutionSuggestion(challenge: string): Promise<string> {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a helpful AI that suggests creative solutions for pet care challenges. Keep suggestions practical and fun."
        },
        {
          role: "user",
          content: `Suggest a creative solution for this pet challenge: "${challenge}". Keep it short and actionable.`
        }
      ],
      max_tokens: 100,
      temperature: 0.7,
    });

    return completion.choices[0]?.message?.content || "Try spending some quality time with your pet!";
  } catch (error) {
    console.error('Error generating solution:', error);
    return "Show your pet some love and attention!";
  }
}
