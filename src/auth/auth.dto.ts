import { IsString, Matches } from "class-validator";
import { Prisma } from "generated/prisma/client.js";

export class SignUpDto implements Prisma.UserCreateInput {
  @IsString()
  username: string;

  @Matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/)
  @IsString()
  password: string;

  @IsString()
  confirmPassowrd: string;

  @Matches()
  email: string;
}
