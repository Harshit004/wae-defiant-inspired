import { NextResponse } from 'next/server';
import { readLatestDB, mutateDB, HttpError } from '@/lib/db';

export async function GET() {
  try {
    const { state: { categories } } = await readLatestDB();
    return NextResponse.json({ success: true, categories: Object.values(categories) });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to read categories.' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, id, title, description, imageUrl, paragraphs } = body;

    if (action === 'create') {
      const category = await mutateDB((dbState) => {
        const generatedId = title.toLowerCase().trim()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');

        if (dbState.categories[generatedId]) {
          throw new HttpError(`Category with title "${title}" already exists.`, 400);
        }

        dbState.categories[generatedId] = {
          id: generatedId,
          title,
          description,
          imageUrl: imageUrl || '',
          paragraphs: paragraphs || [description],
          products: []
        };

        return dbState.categories[generatedId];
      });

      return NextResponse.json({ success: true, category });
    }

    if (action === 'update') {
      const category = await mutateDB((dbState) => {
        if (!id || !dbState.categories[id]) {
          throw new HttpError('Category not found.', 404);
        }

        const existing = dbState.categories[id];
        dbState.categories[id] = {
          ...existing,
          title: title || existing.title,
          description: description || existing.description,
          imageUrl: imageUrl !== undefined ? imageUrl : existing.imageUrl,
          paragraphs: paragraphs || existing.paragraphs
        };

        return dbState.categories[id];
      });

      return NextResponse.json({ success: true, category });
    }

    if (action === 'delete') {
      await mutateDB((dbState) => {
        if (!id || !dbState.categories[id]) {
          throw new HttpError('Category not found.', 404);
        }

        delete dbState.categories[id];
      });

      return NextResponse.json({ success: true, message: 'Category deleted successfully.' });
    }

    return NextResponse.json({ success: false, message: 'Invalid action.' }, { status: 400 });
  } catch (error: any) {
    console.error('Error in Category API:', error);
    const status = error instanceof HttpError ? error.status : 500;
    return NextResponse.json({ success: false, message: error.message || 'Internal server error.' }, { status });
  }
}
