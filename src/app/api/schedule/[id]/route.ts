import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const deleteSchedule = await prisma.schedule.delete({
      where: { id: parseInt(id), userId: parseInt(session.user.id) },
    });

    return NextResponse.json(
      { success: true, message: "Schedule deleted successfully", deleteSchedule },
      { status: 200 }
    );
  } catch (error) {
    console.error("[SCHEDULE_DELETE]", error);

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
    const { name, time, day } = body;

    // ✅ Simpan ke database dengan relasi user
    const newSchedule = await prisma.schedule.update({
      where: { id: parseInt(id), userId: parseInt(session.user.id) },
      data: {
        name,
        day,
        time,
        userId: parseInt(session.user.id),
      },
    });
    return NextResponse.json(
      { success: true, message: "Schedule updated successfully", newSchedule },
      { status: 200 }
    );
  } catch (error) {
    console.error("[SCHEDULE UPDATE]", error);

    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
