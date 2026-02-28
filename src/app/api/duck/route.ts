import { NextResponse } from 'next/server';
import { saveResponse, getAllResponses, getTotalResponses } from '@/lib/duckdb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { word } = body;

    if (!word || typeof word !== 'string') {
      return NextResponse.json(
        { success: false, message: 'Invalid word provided' },
        { status: 400 }
      );
    }

    const result = await saveResponse(word);
    
    return NextResponse.json(result);
  } catch (error) {
    console.error('Error in POST /api/duck:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const responses = await getAllResponses();
    const total = await getTotalResponses();
    
    return NextResponse.json({ responses, total });
  } catch (error) {
    console.error('Error in GET /api/duck:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}