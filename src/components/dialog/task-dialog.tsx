"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CreateTask, EditTask } from "@/lib/validations/task";
import { TaskForm } from "../form/task-form";
import { toast } from "sonner";

interface TaskFormDialogProps {
  title: string;
  trigger: React.ReactNode;
  onSuccess?: () => void;
  method: "create" | "edit";
  defaultValue?: (Partial<CreateTask> & { id?: number }) | Partial<EditTask>;
}

export default function TaskFormDialog({
  title,
  trigger,
  method = "create",
  onSuccess,
  defaultValue,
}: TaskFormDialogProps) {
  const [open, setOpen] = useState(false);

  const handleSubmit = async (data: CreateTask | EditTask) => {
    try {
      if (method === "create") {
        const response = await fetch("/api/task", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });
        if (!response.ok) {
          toast.error("Failed to create task");
        }
        console.log("Create item with data:", data);
      } else {
        const response = await fetch(`/api/task/${defaultValue?.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        });
        if (!response.ok) {
          toast.error("Failed to update task");
        }
        console.log("Edit item with data:", data);
      }

      toast.success(
        method === "create" ? "Task created successfully!" : "Task updated successfully!"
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
          <TaskForm
            onSubmit={handleSubmit}
            defaultValue={defaultValue}
            isEditMode={method === "edit"}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
