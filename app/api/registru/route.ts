import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const entries = await prisma.registruEntry.findMany({
    orderBy: { data: 'desc' },
  });

  const payload = entries.map((e) => ({
    ...e,
    // trimitem data ca "YYYY-MM-DD" pt. filtrare ușoară
    data: e.data.toISOString().split('T')[0],
    createdAt: e.createdAt.toISOString(),
  }));

  return NextResponse.json(payload);
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const sumaNum = parseFloat(String(body.suma ?? '').replace(',', '.'));
    if (isNaN(sumaNum)) {
      return NextResponse.json(
        { error: 'Suma este invalidă' },
        { status: 400 }
      );
    }

    const entry = await prisma.registruEntry.create({
      data: {
        data: body.data ? new Date(body.data) : new Date(),
        tip: body.tip ?? 'venit', // 'venit' | 'cheltuiala'
        categorie: body.categorie ?? 'Neclasificat',
        descriere: body.descriere ?? '',
        suma: sumaNum,
        // 'numerar' | 'card' | 'transfer'
        metodaPlata: body.metodaPlata ?? 'numerar',
        operator: body.operator ?? 'Nespecificat',
      },
    });

    const payload = {
      ...entry,
      data: entry.data.toISOString().split('T')[0],
      createdAt: entry.createdAt.toISOString(),
    };

    return NextResponse.json(payload, { status: 201 });
  } catch (error) {
    console.error('Eroare POST /api/registru', error);
    return NextResponse.json(
      { error: 'Eroare la adăugarea în registru' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const url = new URL(req.url);
    const idParam = url.searchParams.get('id');

    if (!idParam) {
      return NextResponse.json(
        { error: 'Lipsește parametrul id' },
        { status: 400 }
      );
    }

    const id = Number(idParam);
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'id invalid' },
        { status: 400 }
      );
    }

    await prisma.registruEntry.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Eroare DELETE /api/registru', error);
    return NextResponse.json(
      { error: 'Eroare la ștergerea înregistrării' },
      { status: 500 }
    );
  }
}
