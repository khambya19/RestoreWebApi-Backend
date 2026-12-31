import { checkEmailOrPhone, checkPassword } from "@/lib/validators";
import { Check } from "./check.decorator";

export class LoginDto {
  @Check(checkEmailOrPhone)
  identifier!: string;

  @Check(checkPassword)
  password!: string;
}
