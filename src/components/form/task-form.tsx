import { CreateTask, CreateTaskSchema, EditTask, EditTaskSchema } from "@/lib/validations/task";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { useEffect, useState } from "react";
import { Category } from "@/types/task";

interface TaskFormProps {
  defaultValue?: Partial<CreateTask> | Partial<EditTask>;
  onSubmit: (data: CreateTask | EditTask) => void;
  isEditMode?: boolean;
}

export function TaskForm({ defaultValue, onSubmit, isEditMode }: TaskFormProps) {
  const [category, setCategory] = useState<Category[]>([]);
  useEffect(() => {
    const fetchCategory = async () => {
      const response = await fetch("/api/category", {
        method: "GET",
      });
      if (response.ok) {
        const result = await response.json();
        setCategory(result.data);
        console.log(result.data);
      }
    };

    fetchCategory();
  }, []);

  const form = useForm<CreateTask | EditTask>({
    resolver: zodResolver(isEditMode ? EditTaskSchema : CreateTaskSchema),
    defaultValues: {
      title: defaultValue?.title ?? "",
      description: defaultValue?.description ?? "",
      priority: defaultValue?.priority ?? undefined,
      category: defaultValue?.category ?? undefined,
      status: defaultValue?.status ?? undefined,
      dueDate: defaultValue?.dueDate ?? undefined,
      ...defaultValue,
    },
  });

  return (
    <div>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="title">Title</FieldLabel>
                <Input
                  {...field}
                  id="title"
                  type="text"
                  placeholder="Enter your task name"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="description"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="description">Description</FieldLabel>
                <Textarea
                  {...field}
                  id="description"
                  placeholder="Enter your task description"
                  cols={4}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="category"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="category">Category</FieldLabel>
                <Select
                  value={field.value?.toString()}
                  onValueChange={(val) => field.onChange(Number(val))}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {category.map((data) => (
                      <SelectItem key={data.id} value={data.id.toString()}>
                        {data.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="priority"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="priority">Priority</FieldLabel>
                <Select onValueChange={field.onChange} value={field.value ?? ""}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="HIGH">High</SelectItem>
                    <SelectItem value="MEDIUM">Medium</SelectItem>
                    <SelectItem value="LOW">Low</SelectItem>
                  </SelectContent>
                </Select>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="status"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="status">Status</FieldLabel>
                <Select onValueChange={field.onChange} value={field.value ?? ""}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DONE">Done</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="ON_PROGRESS">On Progress</SelectItem>
                    <SelectItem value="CANCELED">Canceled</SelectItem>
                  </SelectContent>
                </Select>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="dueDate"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor="dueDate">Due Date</FieldLabel>
                <Input
                  type="date"
                  value={field.value ? new Date(field.value).toISOString().split("T")[0] : ""}
                  onChange={(e) =>
                    field.onChange(e.target.value ? new Date(e.target.value) : undefined)
                  }
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Field>
            <Button type="submit" className="w-full">
              {isEditMode ? "Update Task" : "Create Task"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
