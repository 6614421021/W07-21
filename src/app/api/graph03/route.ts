import { NextResponse } from 'next/server';
import { executeQuery } from '@/lib/db';


export async function GET() {
  try {
    const products = await executeQuery<{ distributor: string; sum_total_gross: string; }>(
      'SELECT movie_name, theaters FROM topopening ORDER BY theaters DESC limit 10;'
    );
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching products' }, { status: 500 });
  }
}
