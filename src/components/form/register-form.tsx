"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "../ui/separator";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { CreateUser, CreateUserSchema } from "@/lib/validations/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Spinner } from "../ui/spinner";

export function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateUser>({
    resolver: zodResolver(CreateUserSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: CreateUser) => {
    try {
      setLoading(true);
      const result = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!result.ok) {
        toast.error("Registration Failed", {
          description: "Please fill in your data correctly.",
          duration: 3000,
        });
        return;
      }
      toast.success("Registration Success", { duration: 3000 });
      router.push("/login");
      console.log("Login with Data : ", data);
    } catch (error) {
      console.error("Login Error:", error);
      toast.error("Something went wrong", {
        description: "Please try again later.",
        duration: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      {/* Card di atas overlay */}
      <Card className="relative w-full max-w-md shadow-lg bg-card/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-bold text-primary">
            <Link href={"/"}>Priorize</Link>
          </CardTitle>
          <Separator className="my-3" />
          <CardDescription className="text-center">
            <p className="font-medium">Create your account</p>
            <p className="text-sm text-muted-foreground">
              Join Priorize today and start organizing your tasks, staying focused, and making every
              day more productive.
            </p>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="username"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="username">Username</FieldLabel>
                    <Input
                      {...field}
                      id="username"
                      type="username"
                      placeholder="Please input your username"
                      aria-invalid={fieldState.invalid}
                      disabled={loading}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input
                      {...field}
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      aria-invalid={fieldState.invalid}
                      disabled={loading}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
              <Controller
                name="confirmPassword"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
                    <Input
                      {...field}
                      id="confirmPassword"
                      type="password"
                      placeholder="Re-enter your password"
                      aria-invalid={fieldState.invalid}
                      disabled={loading}
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
              <Field>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Spinner className="mr-2 h-4 w-4" />
                      Signing Up...
                    </>
                  ) : (
                    "Sign Up"
                  )}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
          <span>
            Have an account?{" "}
            <Link href="/login" className="ml-1 text-primary underline underline-offset-4">
              Sign In
            </Link>
          </span>

          <Separator className="w-full my-2" />

          <span className="text-xs text-muted-foreground text-center">
            &copy; {new Date().getFullYear()} Priorize • Built by Arvelio Renathan Budisantoso
          </span>
        </CardFooter>
      </Card>
    </div>
  );
}
