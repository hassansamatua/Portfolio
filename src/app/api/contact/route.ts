import { NextRequest, NextResponse } from 'next/server';
import connection from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Validate input
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Insert contact message
    const query = 'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)';
    const values = [name, email, message];

    await connection.execute(query, values);

    return NextResponse.json({
      message: 'Contact message sent successfully'
    });
  } catch (error) {
    console.error('Error sending contact message:', error);
    return NextResponse.json(
      { error: 'Failed to send contact message' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const [messages] = await connection.execute(
      'SELECT * FROM contact_messages ORDER BY created_at DESC'
    );

    return NextResponse.json(messages);
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch contact messages' },
      { status: 500 }
    );
  }
}
