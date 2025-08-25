
import { Groq } from 'groq-sdk';
import { NextRequest, NextResponse } from 'next/server';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();

    if (!text) {
      return new NextResponse('Missing text', { status: 400 });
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
    console.error('Error generating audio:', error);
    return new NextResponse('Error generating audio', { status: 500 });
  }
}
