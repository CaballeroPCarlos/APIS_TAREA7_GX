import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {

  const comentarios =
    await prisma.comentario.findMany({
      orderBy: {
        id: "desc"
      }
    });

  return NextResponse.json(comentarios);
}

export async function POST(req: Request) {

  const body = await req.json();

  const comentario =
    await prisma.comentario.create({
      data: {
        nombre: body.nombre,
        correo: body.correo,
        comentario: body.comentario,
        edad: Number(body.edad)
      }
    });

  return NextResponse.json(comentario, {
    status: 201
  });
}