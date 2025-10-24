import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    // ✅ Ambil session user
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    // ✅ Ambil & validasi body
    const body = await request.json();
    const { name, time, day } = body;

    // ✅ Simpan ke database dengan relasi user
    const newSchedule = await prisma.schedule.create({
      data: {
        name,
        day,
        time,
        userId: parseInt(session.user.id),
      },
    });

    // ✅ Return response sukses
    return NextResponse.json({ success: true, data: newSchedule }, { status: 201 });
  } catch (error) {
    console.error("[SCHEDULE_POST]", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    // ✅ Ambil session user
    const session = await auth();
    if (!session || !session.user?.id) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    // ✅ Ambil schedule berdasarkan userId
    const schedules = await prisma.schedule.findMany({
      where: { userId: parseInt(session.user.id) },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json({ success: true, data: schedules }, { status: 200 });
  } catch (error) {
    console.error("[SCHEDULE_GET]", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
