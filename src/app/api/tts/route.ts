
import { Groq } from 'groq-sdk';
import { NextRequest, NextResponse } from 'next/server';

if (!process.env.GROQ_API_KEY) {
  throw new Error('GROQ_API_KEY is not set in the environment variables');
}

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text || typeof text !== 'string' || text.length > 1000) {
      return new NextResponse('Invalid input text', { status: 400 });
    }

    const response = await groq.audio.speech.create({
      model: 'tts-1',
      voice: 'echo',
      input: text,
    });

    const audioBlob = await response.blob();

    return new NextResponse(audioBlob, {
      headers: {
        'Content-Type': 'audio/mpeg',
      },
    });
  } catch (error) {
    console.error('[TTS_API_ERROR]', error);
    return new NextResponse('Error generating audio', { status: 500 });
  }
}
