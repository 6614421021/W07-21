import { NextResponse } from 'next/server';
import { executeQuery } from '@/lib/db';


export async function GET() {
  try {
    const products = await executeQuery<{ distributor: string; sum_total_gross: string; }>(
      'SELECT distributor, SUM(total_gross) AS sum_total_gross FROM topopening GROUP BY distributor ORDER BY sum_total_gross DESC limit 10;'
    );
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ message: 'Error fetching products' }, { status: 500 });
  }
}
