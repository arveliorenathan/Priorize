import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name } = body;

    const newCategory = await prisma.category.create({
      data: {
        name,
      },
    });

    return NextResponse.json(
      { newCategory, message: "Successfully create category" },
      { status: 201 }
    );
  } catch (error) {
    console.error("[CATEGORY_POST]", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const category = await prisma.category.findMany();
    return NextResponse.json({ success: true, data: category }, { status: 200 });
  } catch (error) {
    console.error("[CATEGORY_GET]", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
