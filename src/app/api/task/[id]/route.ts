import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const deleteTask = await prisma.task.delete({
      where: { id: parseInt(id), userId: parseInt(session.user.id) },
    });

    return NextResponse.json(
      { success: true, message: "Task deleted successfully", deleteTask },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Task_DELETE]", error);

    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    // ✅ Ambil & validasi body
    const body = await request.json();
    const { title, description, priority, category, status, dueDate } = body;

    // ✅ Simpan ke database dengan relasi user
    const newTask = await prisma.task.update({
      where: { id: parseInt(id), userId: parseInt(session.user.id) },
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
    return NextResponse.json(
      { success: true, message: "Task updated successfully", newTask },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Task UPDATE]", error);

    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
