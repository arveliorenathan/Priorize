"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateCategory,
  CreateCategorySchema,
  EditCategory,
  EditCategorySchema,
} from "@/lib/validations/category";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";

interface CategoryFormProps {
  defaultValue?: Partial<CreateCategory> | Partial<EditCategory>;
  onSubmit: (data: CreateCategory | EditCategory) => void;
  isEditMode?: boolean;
}

export function CategoryForm({
  defaultValue,
  onSubmit,
  isEditMode = false,
}: CategoryFormProps) {
  const form = useForm<CreateCategory | EditCategory>({
    resolver: zodResolver(isEditMode ? EditCategorySchema : CreateCategorySchema),
    defaultValues: {
      name: defaultValue?.name ?? "",
      ...defaultValue,
    },
  });

  const handleSubmit = (data: CreateCategory | EditCategory) => {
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
                <FieldLabel htmlFor="name">Category Name</FieldLabel>
                <Input
                  {...field}
                  id="name"
                  type="text"
                  placeholder="Enter your category name"
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Field>
            <Button type="submit" className="w-full">
              {isEditMode ? "Update Category" : "Create Category"}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
