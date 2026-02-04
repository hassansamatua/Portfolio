import { NextRequest, NextResponse } from 'next/server';
import connection from '@/lib/db';

export async function GET() {
  try {
    // Get portfolio sections
    const [sections] = await connection.execute(
      'SELECT * FROM portfolio_sections WHERE is_active = true ORDER BY order_index'
    );

    // Get projects
    const [projects] = await connection.execute(
      'SELECT * FROM projects WHERE is_active = true ORDER BY order_index DESC'
    );

    // Get skills
    const [skills] = await connection.execute(
      'SELECT * FROM skills WHERE is_active = true ORDER BY order_index'
    );

    // Get experience
    const [experience] = await connection.execute(
      'SELECT * FROM experience WHERE is_active = true ORDER BY order_index DESC'
    );

    return NextResponse.json({
      sections,
      projects,
      skills,
      experience
    });
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch portfolio data' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data } = body;

    let query = '';
    let values = [];

    switch (type) {
      case 'project':
        query = 'INSERT INTO projects (title, description, technologies, project_url, github_url, image_url, featured, order_index) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';
        values = [
          data.title,
          data.description,
          JSON.stringify(data.technologies),
          data.project_url,
          data.github_url,
          data.image_url,
          data.featured || false,
          data.order_index || 0
        ];
        break;

      case 'skill':
        query = 'INSERT INTO skills (name, category, proficiency_level, icon, order_index) VALUES (?, ?, ?, ?, ?)';
        values = [
          data.name,
          data.category,
          data.proficiency_level || 50,
          data.icon,
          data.order_index || 0
        ];
        break;

      case 'experience':
        query = 'INSERT INTO experience (company, position, description, start_date, end_date, current_job, order_index) VALUES (?, ?, ?, ?, ?, ?, ?)';
        values = [
          data.company,
          data.position,
          data.description,
          data.start_date,
          data.end_date,
          data.current_job || false,
          data.order_index || 0
        ];
        break;

      default:
        return NextResponse.json(
          { error: 'Invalid type specified' },
          { status: 400 }
        );
    }

    const [result] = await connection.execute(query, values);
    
    return NextResponse.json({
      message: 'Item created successfully',
      id: (result as any).insertId
    });
  } catch (error) {
    console.error('Error creating portfolio item:', error);
    return NextResponse.json(
      { error: 'Failed to create portfolio item' },
      { status: 500 }
    );
  }
}
