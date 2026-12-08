export interface Program {
  id: number;
  name: string;
  description: string | null;
  createdAt: Date;
}

export interface CreateProgramData {
  name: string;
  description?: string;
}

export interface ProgramsRepository {
  findAll(): Promise<Program[]>;
  findByName(name: string): Promise<Program | null>;
  create(data: CreateProgramData): Promise<Program>;
}

export const PROGRAMS_REPOSITORY = Symbol('PROGRAMS_REPOSITORY');
