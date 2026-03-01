import { Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service.js";

@Module({
  exports: [PrismaService],
})
export class DatabaseModule {}
