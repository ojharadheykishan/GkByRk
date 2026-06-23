import OpenAI from 'openai';

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const generateQuizPrompt = async (topic: string) => {
  const response = await client.responses.create({
    model: 'gpt-4.1-mini',
    input: `Create a 5 question multiple choice quiz on ${topic} for competitive exam preparation with one correct answer each.`,
  });
  return response.output[0]?.content[0]?.text || '';
};
