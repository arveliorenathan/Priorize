"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateSchedule,
  CreateScheduleSchema,
  EditSchedule,
  EditScheduleSchema,
} from "@/lib/validations/schedule";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";

interface ScheduleFormProps {
  defaultValues?: Partial<CreateSchedule> | Partial<EditSchedule>;
  onSubmit: (data: CreateSchedule | EditSchedule) => void;
  isEditMode?: boolean;
}

export function ScheduleForm({ defaultValues, onSubmit, isEditMode = false }: ScheduleFormProps) {
  const form = useForm<CreateSchedule | EditSchedule>({
    resolver: zodResolver(isEditMode ? EditScheduleSchema : CreateScheduleSchema),
    defaultValues: {
      name: defaultValues?.name ?? "",
      time: defaultValues?.time ?? "",
      ...defaultValues,
    },
  });

  const handleSubmit = (data: CreateSchedule | EditSchedule) => {
    onSubmit(data);
  };

  return (
    <div>
      <form onSubmit={form.handleSubmit(handleSubmit)}>
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="name">Schedule</FieldLabel>
                <Input
                  {...field}
                  id="name"
                  type="text"
                  placeholder="Enter your schedule"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="time"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="time">Time</FieldLabel>
                <Input {...field} id="time" type="time" aria-invalid={fieldState.invalid} />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Field>
            <Button type="submit" className="w-full">
              {isEditMode ? "Update Schedule" : "Create Schedule"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
