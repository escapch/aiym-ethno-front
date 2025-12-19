import { NextResponse } from 'next/server';
import { client } from '@/lib/sanity/client';
import { CategoriesListQuery } from '@/lib/sanity/queries';

export async function GET() {
  try {
    const categories = await client.fetch(CategoriesListQuery);

    return NextResponse.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error('Sanity fetch error:', error);

    return NextResponse.json(
      { success: false, error: 'Failed to load categories' },
      { status: 500 },
    );
  }
}
