import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  try {
    const body = await request.json();
    const { name } = body;

    const updateCategory = await prisma.category.update({
      where: { id: parseInt(id) },
      data: {
        name: name,
      },
    });
    return NextResponse.json(
      { success: true, message: "Category update successfully", updateCategory },
      { status: 200 }
    );
  } catch (error) {
    console.error("[CATEGORY_UPDATE]", error);

    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  try {
    const deleteCategory = await prisma.category.delete({
      where: { id: parseInt(id) },
    });
    return NextResponse.json(
      { success: true, message: "Category deleted successfully", deleteCategory },
      { status: 200 }
    );
  } catch (error) {
    console.error("[CATEGORY_DELETE]", error);

    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
