import { Module } from '@nestjs/common';

import { PrismaModule } from './core/database/prisma.module';
import { ProgramsModule } from './features/programs/programs.module';

@Module({
  imports: [PrismaModule, ProgramsModule],
})
export class AppModule {}