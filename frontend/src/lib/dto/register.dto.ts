import { checkConfirmPassword, checkEmail, checkFullName, checkPassword, checkPhone } from "@/lib/validators";
import { Check } from "./check.decorator";

export class RegisterDto {
  @Check(checkFullName)
  fullName!: string;

  @Check(checkEmail)
  email!: string;

  @Check(checkPhone)
  phone!: string;

  @Check(checkPassword)
  password!: string;

  @Check<RegisterDto>((value, form) => checkConfirmPassword(value, form.password))
  confirmPassword!: string;
}
