import { BadRequestException, Injectable } from "@nestjs/common";
import { SignUpDto } from "./auth.dto.js";
import { PrismaService } from "src/db/prisma.service.js";
import { Prisma } from "generated/prisma/client.js";

@Injectable()
export class AuthService {
  constructor(private readonly databaseService: PrismaService) {}

  async createNewAccount(data: Prisma.UserCreateInput) {
    if (data.password !== data.confirmPassowrd) {
      throw new BadRequestException("Password is not matches");
    }

    if (
      await this.databaseService.user.findFirst({
        where: {
          username: { equals: data.username },
        },
      })
    ) {
      throw new BadRequestException("Username is exists");
    }

    return await this.databaseService.user.create({
      data,
      select: { username, password, email },
    });
  }
}
