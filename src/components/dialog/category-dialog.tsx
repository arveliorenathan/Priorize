"use client";
import React, { useCallback, useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { CreateCategory, EditCategory } from "@/lib/validations/category";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Category } from "@/types/task";
import { Button } from "../ui/button";
import { Pencil, Trash2 } from "lucide-react";
import { CategoryForm } from "../form/category-form";

interface InventoryFormDialogProps {
  title: string;
  trigger: React.ReactNode;
  onSuccess?: () => void;
  method: "create" | "edit";
  defaultValue?: (Partial<CreateCategory> & { id?: number }) | Partial<EditCategory>;
}

export default function CategoryFormDialog({
  title,
  trigger,
  method = "create",
  onSuccess,
  defaultValue,
}: InventoryFormDialogProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<Category[]>([]);

  const fetchCategory = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/category", {
        method: "GET",
      });
      if (response.ok) {
        const result = await response.json();
        setData(result.data || []);
      } else {
        toast.error("Failed to fetch categories");
        setData([]);
      }
    } catch (error) {
      console.error("Fetch Category Error:", error);
      toast.error("An error occurred while fetching categories");
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategory();
  }, [fetchCategory]);

  const handleSubmit = async (data: CreateCategory | EditCategory) => {
    try {
      if (method === "create") {
        const response = await fetch("/api/category", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });
        if (!response.ok) {
          toast.error("Failed to create category");
        }
        console.log("Create item with data:", data);
      } else {
        const response = await fetch(`/api/category/${defaultValue?.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });
        if (!response.ok) {
          toast.error("Failed to update category");
        }
        console.log("Edit item with data:", data);
      }

      toast.success(
        method === "create" ? "Category created successfully!" : "Category updated successfully!"
      );

      onSuccess?.();
      setOpen(false);
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("An error occurred while submitting the form.");
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>{trigger}</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-center text-xl font-bold">{title}</DialogTitle>
          </DialogHeader>

          {method === "create" ? (
            <>
              {/* Tabel untuk list category */}
              <div className="max-h-[300px] overflow-y-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-center">Name</TableHead>
                      <TableHead className="text-center">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading ? (
                      <TableRow>
                        <TableCell colSpan={2} className="text-center text-muted-foreground py-4">
                          Loading...
                        </TableCell>
                      </TableRow>
                    ) : data.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={2} className="text-center text-muted-foreground py-4">
                          No categories found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      data.map((category) => (
                        <TableRow key={category.id}>
                          <TableCell className="text-center">{category.name}</TableCell>
                          <TableCell>
                            <div className="flex justify-center space-x-2">
                              {/* Edit form dialog */}
                              <CategoryFormDialog
                                title="Edit Category"
                                method="edit"
                                trigger={
                                  <Button size="sm" variant="outline">
                                    <Pencil className="w-4 h-4 mr-1" /> Edit
                                  </Button>
                                }
                                defaultValue={category} // Kirim data yang mau diedit
                                onSuccess={fetchCategory} // Perbarui data setelah edit
                              />

                              {/* Alert dialog untuk delete */}
                              <Button size="sm" variant="destructive">
                                <Trash2 className="w-4 h-4 mr-1" /> Delete
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Form create category */}
              <CategoryForm
                onSubmit={handleSubmit}
                defaultValue={defaultValue}
                isEditMode={false}
              />
            </>
          ) : (
            // Kalau edit, hanya tampilkan form edit
            <CategoryForm onSubmit={handleSubmit} defaultValue={defaultValue} isEditMode={true} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
