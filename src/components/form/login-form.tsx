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
import { Login, LoginSchema } from "@/lib/validations/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { signIn, useSession } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner"; // pakai spinner dari ShadCN

export function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const session = useSession();

  const form = useForm<Login>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: Login) => {
    try {
      setLoading(true);

      const res = await signIn("credentials", {
        username: data.username,
        password: data.password,
        redirect: false,
      });

      if (res?.error) {
        toast.error("Login Failed", {
          description: res.error || "Invalid credentials.",
        });
        return;
      } else {
        toast.success("Login Success", {
          description: `Welcome back ${session?.data?.user.username}`,
          duration: 3000,
        });
        router.refresh();
        router.push("/weekly");
      }
    } catch (error) {
      toast.error("Unexpected error", {
        description: "Something went wrong. Please try again.",
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <Card className="relative w-full max-w-md shadow-lg bg-card/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-2xl text-center font-bold text-primary">
            <Link href={"/"}>Priorize</Link>
          </CardTitle>
          <Separator className="my-3" />
          <CardDescription className="text-center">
            <p className="font-medium">Welcome to Priorize</p>
            <p className="text-sm text-muted-foreground">
              Glad to have you back! Log in to organize your tasks, stay focused, and make every day
              more productive.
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
                      placeholder="Please input your password"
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
                      Signing In...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>

        <CardFooter className="flex flex-col items-center gap-3 text-sm text-muted-foreground">
          <span>
            Don&apos;t have an account?{" "}
            <Link href="/register" className="ml-1 text-primary underline underline-offset-4">
              Sign up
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
