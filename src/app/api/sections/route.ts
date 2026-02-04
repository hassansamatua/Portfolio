import { NextRequest, NextResponse } from 'next/server';
import connection from '@/lib/db';

export async function GET() {
  try {
    const [sections] = await connection.execute(
      'SELECT * FROM portfolio_sections WHERE is_active = true ORDER BY order_index'
    );

    return NextResponse.json(sections);
  } catch (error) {
    console.error('Error fetching sections:', error);
    return NextResponse.json(
      { error: 'Failed to fetch sections' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, title, content, order_index, is_active } = body;

    const query = `
      UPDATE portfolio_sections 
      SET title = ?, content = ?, order_index = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    const values = [title, content, order_index, is_active, id];

    await connection.execute(query, values);

    return NextResponse.json({
      message: 'Section updated successfully'
    });
  } catch (error) {
    console.error('Error updating section:', error);
    return NextResponse.json(
      { error: 'Failed to update section' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { section_key, title, content, order_index, is_active } = body;

    // Check if section already exists
    const [existing] = await connection.execute(
      'SELECT id FROM portfolio_sections WHERE section_key = ?',
      [section_key]
    );

    if (Array.isArray(existing) && existing.length > 0) {
      return NextResponse.json(
        { error: `Section with key '${section_key}' already exists. Use PUT to update existing sections.` },
        { status: 409 }
      );
    }

    const query = `
      INSERT INTO portfolio_sections (section_key, title, content, order_index, is_active)
      VALUES (?, ?, ?, ?, ?)
    `;
    const values = [section_key, title, content, order_index || 0, is_active !== false];

    await connection.execute(query, values);

    return NextResponse.json({
      message: 'Section created successfully'
    });
  } catch (error) {
    console.error('Error creating section:', error);
    
    // Check if it's a duplicate entry error
    if (error instanceof Error && error.message.includes('Duplicate entry')) {
      return NextResponse.json(
        { error: 'Section with this key already exists. Use a different section key or update the existing section.' },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to create section' },
      { status: 500 }
    );
  }
}
