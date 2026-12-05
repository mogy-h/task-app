// app/api/tasks/[id]/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const body = await request.json();

  // 部分更新なので、送られてきたフィールドだけ data に詰める
  const data: { title?: string; status?: string } = {};

  if (typeof body.title === "string") {
    data.title = body.title;
  }
  if (typeof body.status === "string") {
    data.status = body.status;
  }

  const task = await prisma.task.update({
    where: { id },
    data: data,
  });

  return NextResponse.json(task);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;

  await prisma.task.delete({
    where: { id },
  });

  // 削除したので返す本体はない。204 を使ってもよいが、扱いやすい 200 + JSON にする
  return NextResponse.json({ ok: true });
}
