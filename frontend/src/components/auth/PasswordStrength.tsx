import { getPasswordStrength } from "@/lib/validators";

export default function PasswordStrength({ password }: { password: string }) {
  if (!password) return null;
  const { score, total, label } = getPasswordStrength(password);
  const color = label === "Strong" ? "bg-green-600" : label === "Medium" ? "bg-yellow-500" : "bg-red-500";

  return (
    <div className="mt-2">
      <div className="flex gap-1">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded ${i < score ? color : "bg-gray-200"}`} />
        ))}
      </div>
      <p className="mt-1 text-sm text-gray-500">Password strength: {label}</p>
    </div>
  );
}