"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LockKeyhole, Mail, Phone, UserPlus, UserRound } from "lucide-react";
import { RegisterDto } from "@/lib/dto/register.dto";
import { fieldStatus } from "@/lib/field-status";
import { cleanPhone } from "@/lib/validators";
import AuthCard from "./AuthCard";
import FormField from "./FormField";
import PasswordStrength from "./PasswordStrength";

const resolver = classValidatorResolver(RegisterDto);

// Email sits right above the password because password managers fill the username into that box.
const fields = [
  { name: "fullName", label: "Full name", icon: UserRound, type: "text", placeholder: "Your name", autoComplete: "name" },
  { name: "phone", label: "Phone number", icon: Phone, type: "tel", placeholder: "98XXXXXXXX", autoComplete: "tel" },
  { name: "email", label: "Email", icon: Mail, type: "email", placeholder: "Enter your email", autoComplete: "email" },
  { name: "password", label: "Password", icon: LockKeyhole, type: "password", placeholder: "At least 8 characters", autoComplete: "new-password", hint: "Use 8+ characters with uppercase, lowercase, a number and a special character" },
  { name: "confirmPassword", label: "Confirm password", icon: LockKeyhole, type: "password", placeholder: "Type it again", autoComplete: "new-password" },
] as const;

export default function RegisterForm() {
  const { register, handleSubmit, control, getFieldState, formState } = useForm<RegisterDto>({
    resolver,
    mode: "all",
    defaultValues: { fullName: "", email: "", phone: "", password: "", confirmPassword: "" },
  });
  const [showPasswords, setShowPasswords] = useState(false); // shared by both password boxes
  const password = useWatch({ control, name: "password" });

  return (
    <AuthCard
      badge="Join ReStore"
      title="Create your account"
      subtitle="Start buying and selling used electronics."
      submitLabel="Create account"
      submitIcon={UserPlus}
      onSubmit={handleSubmit(() => alert("Ready to send to backend"))}
      footer={<>Already have an account? <Link href="/login" className="font-semibold text-brand hover:underline">Log in</Link></>}
    >
      {fields.map(({ name, ...field }) => (
        <FormField
          key={name}
          id={name}
          {...field}
          showPassword={showPasswords}
          onToggleShow={() => setShowPasswords(!showPasswords)}
          {...fieldStatus(getFieldState(name, formState), formState.isSubmitted)}
          {...register(name, {
            deps: name === "password" ? "confirmPassword" : undefined, // re-check it when the password changes
            setValueAs: name === "phone" ? cleanPhone : undefined,
          })}
        >
          {name === "password" && <PasswordStrength password={password} />}
        </FormField>
      ))}
    </AuthCard>
  );
}
