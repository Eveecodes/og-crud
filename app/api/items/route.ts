import { NextResponse } from "next/server";

let items: { id: number; name: string }[] = [];
let idCounter = 1;

// GET
export async function GET() {
  return NextResponse.json(items);
}

// POST
export async function POST(req: Request) {
  const body = await req.json();
  const newItem = { id: idCounter++, name: body.name };
  items.push(newItem);
  return NextResponse.json(newItem);
}

// PUT
export async function PUT(req: Request) {
  const body = await req.json();
  items = items.map((item) =>
    item.id === body.id ? { ...item, name: body.name } : item
  );
  return NextResponse.json({ success: true });
}

// DELETE
export async function DELETE(req: Request) {
  const body = await req.json();
  items = items.filter((item) => item.id !== body.id);
  return NextResponse.json({ success: true });
}
