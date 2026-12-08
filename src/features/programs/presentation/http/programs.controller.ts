import { Body, Controller, Get, Post } from '@nestjs/common';

import { ProgramsApplicationService } from '../../application/programs.application.service';
import { CreateProgramDto } from './dto/create-program.dto';

@Controller('programs')
export class ProgramsController {
  constructor(
    private readonly programsApplicationService: ProgramsApplicationService,
  ) {}

  @Get()
  getPrograms() {
    return this.programsApplicationService.getPrograms();
  }

  @Post()
  createProgram(@Body() dto: CreateProgramDto) {
    return this.programsApplicationService.createProgram(dto);
  }
}
