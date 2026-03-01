import { Module } from "@nestjs/common";
import { PrismaService } from "./db/prisma.service.js";
import { AppController } from "./app.controller.js";
import { AppService } from "./app.service.js";
import { DatabaseModule } from "./db/db.module.js";

@Module({
  imports: [DatabaseModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
