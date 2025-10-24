import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { Priority, Status } from "@prisma/client";
import { auth } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const session = await auth();
  try {
    if (!session || !session.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, priority, category, status, dueDate } = body;

    // Buat tugas baru
    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        priority,
        categoryId: parseInt(category),
        status,
        dueDate: new Date(dueDate),
        userId: parseInt(session.user.id),
      },
    });

    // Respons sukses
    return NextResponse.json({ success: true, data: newTask }, { status: 201 });
  } catch (error) {
    console.error("[TASK_POST]", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const session = await auth();
  try {
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const priority = searchParams.get("priority") as Priority | null;
    const status = searchParams.get("status") as Status | null;
    const category = searchParams.get("category")
      ? parseInt(searchParams.get("category") as string)
      : undefined;

    const where = {
      userId: parseInt(session.user.id),
      ...(priority && { priority }),
      ...(status && { status }),
      ...(category && { categoryId: category }),
      ...(search && {
        OR: [
          { title: { contains: search } },
          { description: { contains: search} },
        ],
      }),
    };

    const tasks = await prisma.task.findMany({
      where,
      include: { category: true },
    });

    return NextResponse.json({ success: true, data: tasks });
  } catch (error) {
    console.error("[TASKS_GET]", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
