"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LockKeyhole, LogIn, UserRound } from "lucide-react";
import { LoginDto } from "@/lib/dto/login.dto";
import { fieldStatus } from "@/lib/field-status";
import { cleanPhone } from "@/lib/validators";
import AuthCard from "./AuthCard";
import FormField from "./FormField";

const resolver = classValidatorResolver(LoginDto);

export default function LoginForm() {
  const { register, handleSubmit, getFieldState, formState } = useForm<LoginDto>({
    resolver,
    mode: "all",
    defaultValues: { identifier: "", password: "" },
  });

  return (
    <AuthCard
      badge="Welcome back"
      title="Login to continue"
      subtitle="Access your account and active listings."
      submitLabel="Login to ReStore"
      submitIcon={LogIn}
      onSubmit={handleSubmit(() => alert("Ready to send to backend"))}
      footer={<>New to ReStore? <Link href="/register" className="font-semibold text-brand hover:underline">Create an account</Link></>}
    >
      <FormField
        id="identifier"
        label="Email or phone number"
        icon={UserRound}
        placeholder="Enter your email or phone number"
        hint="Enter your registered Nepali mobile (+977) or email"
        autoComplete="username"
        autoCapitalize="none"
        {...fieldStatus(getFieldState("identifier", formState), formState.isSubmitted)}
        {...register("identifier", { setValueAs: cleanPhone })}
      />
      <FormField
        id="password"
        label="Password"
        icon={LockKeyhole}
        placeholder="Enter your password"
        type="password"
        autoComplete="current-password"
        {...fieldStatus(getFieldState("password", formState), formState.isSubmitted)}
        {...register("password")}
      />
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <label className="flex cursor-pointer items-center gap-2 py-1">
          <input type="checkbox" className="size-4 accent-brand" /> Remember me
        </label>
        <Link href="/forget-password" className="py-1 font-semibold text-brand hover:underline">Forgot password?</Link>
      </div>
    </AuthCard>
  );
}
