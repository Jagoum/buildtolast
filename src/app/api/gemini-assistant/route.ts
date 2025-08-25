
import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextRequest, NextResponse } from 'next/server';

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is not set in the environment variables');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string' || prompt.length > 1000) {
      return new NextResponse('Invalid prompt', { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro"});
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return new NextResponse(JSON.stringify({ text }), { status: 200 });
  } catch (error) {
    console.error('[GEMINI_API_ERROR]', error);
    return new NextResponse('Error generating content', { status: 500 });
  }
}
