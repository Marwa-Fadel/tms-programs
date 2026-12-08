import { Injectable } from '@nestjs/common';

import { PrismaService } from 'src/core/database/prisma.service';
import type {
  CreateProgramData,
  ProgramsRepository,
} from '../domain/program.types';

@Injectable()
export class ProgramsPrismaRepository implements ProgramsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.program.findMany({
      orderBy: { name: 'asc' },
    });
  }

  findByName(name: string) {
    return this.prisma.program.findUnique({
      where: { name },
    });
  }

  create(data: CreateProgramData) {
    return this.prisma.program.create({ data });
  }
}
