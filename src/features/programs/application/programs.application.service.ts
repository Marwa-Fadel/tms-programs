import { HttpStatus, Inject, Injectable } from '@nestjs/common';

import { AppException } from 'src/shared/exceptions/app.exception';
import { successResponse } from 'src/shared/utils/response.util';
import {
  PROGRAMS_REPOSITORY,
  type ProgramsRepository,
} from '../domain/program.types';
import { CreateProgramDto } from '../presentation/http/dto/create-program.dto';

@Injectable()
export class ProgramsApplicationService {
  constructor(
    @Inject(PROGRAMS_REPOSITORY)
    private readonly programsRepository: ProgramsRepository,
  ) {}

  async getPrograms() {
    const response = await this.programsRepository.findAll();
    return successResponse({ response });
  }

  async createProgram(dto: CreateProgramDto) {
    const name = dto.name.trim();

    if (!name) {
      throw new AppException({
        message: 'اسم البرنامج مطلوب',
        errorCode: 'PROGRAM_NAME_REQUIRED',
        statusCode: HttpStatus.BAD_REQUEST,
      });
    }

    const existing = await this.programsRepository.findByName(name);

    if (existing) {
      throw new AppException({
        message: 'اسم البرنامج موجود مسبقا',
        errorCode: 'PROGRAM_NAME_ALREADY_EXISTS',
        statusCode: HttpStatus.CONFLICT,
      });
    }

    const response = await this.programsRepository.create({
      name,
      description: dto.description?.trim() || undefined,
    });

    return successResponse({ response });
  }
}
