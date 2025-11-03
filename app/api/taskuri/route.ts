import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const tasks = await prisma.task.findMany({
    orderBy: { id: 'desc' },
  });

  return NextResponse.json(
    tasks.map((t) => ({
      ...t,
      dataCreare: t.dataCreare.toISOString().split('T')[0],
      dataLimita: t.dataLimita ? t.dataLimita.toISOString().split('T')[0] : '',
    }))
  );
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const task = await prisma.task.create({
      data: {
        titlu: body.titlu,
        descriere: body.descriere ?? '',
        prioritate: body.prioritate ?? 'medie',
        status: 'nou',
        asignatLa: body.asignatLa ?? '',
        dataLimita: body.dataLimita ? new Date(body.dataLimita) : null,
        createdBy: body.createdBy ?? 'Manager',
        necesitaPoza: !!body.necesitaPoza,
      },
    });

    return NextResponse.json(
      {
        ...task,
        dataCreare: task.dataCreare.toISOString().split('T')[0],
        dataLimita: task.dataLimita ? task.dataLimita.toISOString().split('T')[0] : '',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Eroare la crearea taskului' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status, pozaFinalizare } = body as {
      id: number;
      status: string;
      pozaFinalizare?: string;
    };

    if (!id || !status) {
      return NextResponse.json(
        { error: 'id și status sunt necesare' },
        { status: 400 }
      );
    }

    const task = await prisma.task.update({
      where: { id },
      data: {
        status,
        ...(pozaFinalizare && { pozaFinalizare }),
      },
    });

    return NextResponse.json(
      {
        ...task,
        dataCreare: task.dataCreare.toISOString().split('T')[0],
        dataLimita: task.dataLimita ? task.dataLimita.toISOString().split('T')[0] : '',
      }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Eroare la actualizarea taskului' },
      { status: 500 }
    );
  }
}
