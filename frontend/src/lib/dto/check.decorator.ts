import { registerDecorator, type ValidationArguments } from "class-validator";

type CheckFn<T> = (value: string, form: T) => string | undefined;

// Validates a field with a function that returns an error message, or undefined when valid.
export function Check<T extends object>(check: CheckFn<T>) {
  const run = (value: unknown, args?: ValidationArguments) => check(String(value ?? ""), args?.object as T);

  return (target: T, propertyName: string) => {
    registerDecorator({
      name: "check",
      target: target.constructor,
      propertyName,
      validator: {
        validate: (value, args) => !run(value, args),
        defaultMessage: (args) => run(args?.value, args) ?? "",
      },
    });
  };
}
