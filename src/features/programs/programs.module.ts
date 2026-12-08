import { Module } from '@nestjs/common';

import { ProgramsApplicationService } from './application/programs.application.service';
import { PROGRAMS_REPOSITORY } from './domain/program.types';
import { ProgramsPrismaRepository } from './infrastructure/programs-prisma.repository';
import { ProgramsController } from './presentation/http/programs.controller';

@Module({
  controllers: [ProgramsController],
  providers: [
    ProgramsApplicationService,
    ProgramsPrismaRepository,
    {
      provide: PROGRAMS_REPOSITORY,
      useExisting: ProgramsPrismaRepository,
    },
  ],
  exports: [ProgramsApplicationService],
})
export class ProgramsModule {}
