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
    const { action, id, title, h1, description, imageUrl, paragraphs, introHeading, introContent, sections, faqs } = body;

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
          h1: h1 || '',
          description,
          imageUrl: imageUrl || '',
          paragraphs: paragraphs || [description],
          introHeading: introHeading || '',
          introContent: introContent || '',
          sections: Array.isArray(sections) ? sections : [],
          faqs: Array.isArray(faqs) ? faqs : [],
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
          h1: h1 !== undefined ? h1 : existing.h1,
          description: description || existing.description,
          imageUrl: imageUrl !== undefined ? imageUrl : existing.imageUrl,
          paragraphs: paragraphs || existing.paragraphs,
          introHeading: introHeading !== undefined ? introHeading : existing.introHeading,
          introContent: introContent !== undefined ? introContent : existing.introContent,
          sections: sections !== undefined ? sections : existing.sections,
          faqs: faqs !== undefined ? faqs : existing.faqs,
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
