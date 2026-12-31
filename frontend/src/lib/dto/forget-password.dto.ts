import { checkEmail } from "@/lib/validators";
import { Check } from "./check.decorator";

export class ForgetPasswordDto {
  @Check(checkEmail)
  email!: string;
}
