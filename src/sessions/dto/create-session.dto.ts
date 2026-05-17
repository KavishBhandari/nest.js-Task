
import {
  IsDateString,
  IsObject,
  IsOptional,
  IsString,
  IsEnum,
} from 'class-validator';
import { sessionStatus } from '../../utils/constants';

export class CreateSessionDto {
  @IsString()
  sessionId!: string;

  @IsOptional()
  @IsEnum(sessionStatus)
  status?: sessionStatus;

  @IsString()
  language!: string;

  @IsDateString()
  startedAt!: string;

  @IsOptional()
  @IsDateString()
  endedAt?: string | null;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;
};