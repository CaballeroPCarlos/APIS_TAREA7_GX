import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {

  const pedidos =
    await prisma.pedido.findMany({
      orderBy: {
        id: "desc"
      }
    });

  return NextResponse.json(pedidos);
}

export async function POST(req: Request) {

  const body = await req.json();

  const pedido =
    await prisma.pedido.create({
      data: {
        nombre: body.nombre,
        correo: body.correo,
        pedido: body.pedido
      }
    });

  return NextResponse.json(pedido, {
    status: 201
  });
}