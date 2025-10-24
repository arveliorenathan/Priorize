"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CreateSchedule, EditSchedule } from "@/lib/validations/schedule";
import { ScheduleForm } from "../form/schedule-form";
import { toast } from "sonner";

interface ScheduleFormDialogProps {
  title: string;
  trigger: React.ReactNode;
  day: string;
  onSuccess?: () => void;
  method: "create" | "edit";
  defaultValue?: (Partial<CreateSchedule> & { id?: number }) | Partial<EditSchedule>;
}

export default function ScheduleDialog({
  title,
  trigger,
  day,
  method = "create",
  onSuccess,
  defaultValue,
}: ScheduleFormDialogProps) {
  const [open, setOpen] = useState(false);

  const handleSubmit = async (data: CreateSchedule | EditSchedule) => {
    const submittedData = {
      ...data,
      day: day ?? undefined,
    };
    try {
      if (method === "create") {
        const response = await fetch("/api/schedule", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submittedData),
        });
        if (!response.ok) {
          toast.error("Failed to create schedule");
        }
        console.log("Creating schedule with data:", { ...data, day });
      } else if (method === "edit") {
        console.log("Editing schedule with data:", { ...data, id: defaultValue?.id });
        // TODO: panggil API edit
        const response = await fetch(`/api/schedule/${defaultValue?.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submittedData),
        });
        if (!response.ok) {
          toast.error("Failed to update schedule");
        }
      }
      toast.success(
        method === "create" ? "Schedule created successfully!" : "Schedule updated successfully!"
      );

      onSuccess?.();
      setOpen(false);
    } catch (error) {
      console.error("Submit error:", error);
      toast.error("An error occurred while submitting the form.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center text-xl font-bold">{title}</DialogTitle>
        </DialogHeader>
        <ScheduleForm
          onSubmit={handleSubmit}
          defaultValues={defaultValue}
          isEditMode={method === "edit"}
        />
      </DialogContent>
    </Dialog>
  );
}
