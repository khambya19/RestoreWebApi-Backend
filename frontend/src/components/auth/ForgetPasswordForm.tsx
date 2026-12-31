"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { Mail, Send } from "lucide-react";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";
import { fieldStatus } from "@/lib/field-status";
import AuthCard from "./AuthCard";
import FormField from "./FormField";

const resolver = classValidatorResolver(ForgetPasswordDto);

export default function ForgetPasswordForm() {
  const { register, handleSubmit, getFieldState, formState } = useForm<ForgetPasswordDto>({
    resolver,
    mode: "all",
    defaultValues: { email: "" },
  });

  return (
    <AuthCard
      badge="Account recovery"
      title="Forgot password?"
      subtitle="Enter your email to reset your password."
      submitLabel="Send reset link"
      submitIcon={Send}
      onSubmit={handleSubmit(() => alert("Ready to send to backend"))}
      footer={<Link href="/login" className="font-semibold text-brand hover:underline">Back to login</Link>}
    >
      <FormField
        id="email"
        label="Email"
        icon={Mail}
        placeholder="Enter your email"
        type="email"
        autoComplete="email"
        {...fieldStatus(getFieldState("email", formState), formState.isSubmitted)}
        {...register("email")}
      />
    </AuthCard>
  );
}
