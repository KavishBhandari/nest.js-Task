import {
  IsEnum,
  IsObject,
  IsOptional,
  IsDateString,
} from 'class-validator';
import type { EventPayload } from "../../interface/conversationEventPayload";
import { eventType } from "../../utils/constants";

export class CreateEventDto {
  @IsEnum(eventType)
  type!: eventType;

  @IsObject()
  payload!: EventPayload;

  
  @IsDateString()
  timestamp!: Date;
}