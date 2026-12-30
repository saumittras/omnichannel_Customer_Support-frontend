"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, ShieldCheck } from "lucide-react";
import { signIn, signUp } from "@/core/auth/auth-client";
import { getDefaultRouteForRole, USER_ROLES, type UserRole } from "@/core/auth/rbac";
import { notifyError, notifySuccess } from "@/core/utils/toast";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  loginSchema,
  registerSchema,
  type LoginFormValues,
  type RegisterFormValues,
} from "../schemas";

type SocialProvider = "google" | "facebook" | "instagram";

interface AuthCardProps {
  mode: "login" | "register";
}

export function AuthCard({ mode }: AuthCardProps) {
  const router = useRouter();
  const [socialLoading, setSocialLoading] = useState<SocialProvider | null>(null);

  const isLogin = mode === "login";

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", businessName: "", email: "", password: "", confirmPassword: "" },
  });

  const handleSocialLogin = async (provider: SocialProvider) => {
    try {
      setSocialLoading(provider);
      await signIn.social({
        provider,
        callbackURL: "/inbox",
      });
    } catch {
      notifyError(`Failed to sign in with ${provider}. Please try again.`);
      setSocialLoading(null);
    }
  };

  const handleDemoLogin = (role: UserRole, label: string) => {
    document.cookie = `omniai_demo_role=${role}; path=/; max-age=86400; SameSite=Lax`;
    notifySuccess(`Signed in as ${label}`, "Browsing with interactive mock data.");
    router.push(getDefaultRouteForRole(role));
  };

  const onLoginSubmit = async (values: LoginFormValues) => {
    const res = await signIn.email({
      email: values.email,
      password: values.password,
    });
    if (res.error) {
      notifyError("Sign in failed", res.error.message || "Invalid email or password");
      return;
    }
    const role = (res.data?.user as { role?: string } | undefined)?.role;
    notifySuccess("Welcome back to OmniAI");
    router.push(getDefaultRouteForRole(role));
  };

  const onRegisterSubmit = async (values: RegisterFormValues) => {
    const res = await signUp.email({
      email: values.email,
      password: values.password,
      name: values.name,
    });
    if (res.error) {
      notifyError("Registration failed", res.error.message || "Could not create account");
      return;
    }
    notifySuccess("Workspace account created");
    router.push("/inbox");
  };

  const isSubmitting = isLogin ? loginForm.formState.isSubmitting : registerForm.formState.isSubmitting;

  return (
    <FadeIn className="w-full max-w-md">
      <Card className="border-border/60 shadow-lg">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">
            {isLogin ? "Sign in to OmniAI" : "Create your OmniAI Workspace"}
          </CardTitle>
          <CardDescription>
            {isLogin
              ? "Access your omnichannel AI support inbox & dashboard"
              : "Start automating WhatsApp, Messenger & Instagram support"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={socialLoading !== null || isSubmitting}
              onClick={() => handleSocialLogin("google")}
            >
              {socialLoading === "google" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Google"}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={socialLoading !== null || isSubmitting}
              onClick={() => handleSocialLogin("facebook")}
            >
              {socialLoading === "facebook" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Facebook"}
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={socialLoading !== null || isSubmitting}
              onClick={() => handleSocialLogin("instagram")}
            >
              {socialLoading === "instagram" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Instagram"}
            </Button>
          </div>

          <div className="relative flex items-center py-1">
            <Separator className="flex-1" />
            <span className="px-3 text-xs uppercase text-muted-foreground">or continue with email</span>
            <Separator className="flex-1" />
          </div>

          {isLogin ? (
            <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-3" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@company.com" {...loginForm.register("email")} />
                {loginForm.formState.errors.email && (
                  <p className="text-xs text-destructive">{loginForm.formState.errors.email.message}</p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" {...loginForm.register("password")} />
                {loginForm.formState.errors.password && (
                  <p className="text-xs text-destructive">{loginForm.formState.errors.password.message}</p>
                )}
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign In
              </Button>
            </form>
          ) : (
            <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-3" noValidate>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Jane Doe" {...registerForm.register("name")} />
                  {registerForm.formState.errors.name && (
                    <p className="text-xs text-destructive">{registerForm.formState.errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input id="businessName" placeholder="Acme Store" {...registerForm.register("businessName")} />
                  {registerForm.formState.errors.businessName && (
                    <p className="text-xs text-destructive">{registerForm.formState.errors.businessName.message}</p>
                  )}
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="reg-email">Work Email</Label>
                <Input id="reg-email" type="email" placeholder="owner@acme.com" {...registerForm.register("email")} />
                {registerForm.formState.errors.email && (
                  <p className="text-xs text-destructive">{registerForm.formState.errors.email.message}</p>
                )}
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="reg-password">Password</Label>
                  <Input id="reg-password" type="password" placeholder="••••••••" {...registerForm.register("password")} />
                  {registerForm.formState.errors.password && (
                    <p className="text-xs text-destructive">{registerForm.formState.errors.password.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="confirmPassword">Confirm</Label>
                  <Input id="confirmPassword" type="password" placeholder="••••••••" {...registerForm.register("confirmPassword")} />
                  {registerForm.formState.errors.confirmPassword && (
                    <p className="text-xs text-destructive">{registerForm.formState.errors.confirmPassword.message}</p>
                  )}
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Workspace
              </Button>
            </form>
          )}

          <div className="space-y-2 border-t pt-4">
            <p className="text-center text-xs font-medium text-muted-foreground">
              Instant Demo Preview (No Backend Required)
            </p>
            <div className="grid grid-cols-3 gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() => handleDemoLogin(USER_ROLES.ADMIN, "Business Admin")}
              >
                Admin
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() => handleDemoLogin(USER_ROLES.AGENT, "Support Agent")}
              >
                Agent
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="text-xs"
                onClick={() => handleDemoLogin(USER_ROLES.SUPER_ADMIN, "Super Admin")}
              >
                Super Admin
              </Button>
            </div>
          </div>
        </CardContent>

        <CardFooter className="justify-center text-sm text-muted-foreground">
          {isLogin ? (
            <span>
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-medium text-primary underline underline-offset-4 hover:opacity-80">
                Sign up
              </Link>
            </span>
          ) : (
            <span>
              Already have a workspace?{" "}
              <Link href="/login" className="font-medium text-primary underline underline-offset-4 hover:opacity-80">
                Sign in
              </Link>
            </span>
          )}
        </CardFooter>
      </Card>
    </FadeIn>
  );
}
