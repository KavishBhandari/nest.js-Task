import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { ConversationSession } from './conversationSession';
import { eventType } from '../../utils/constants';
import type { EventPayload } from "../../interface/conversationEventPayload";

@Schema({ collection: 'conversation_events' })
export class ConversationEvent {
  @Prop({
    type: Types.ObjectId,
    ref: ConversationSession.name,
    required: true,
    index: true,
  })
  sessionId!: Types.ObjectId;

  @Prop({ required: true, enum: eventType })
  type!: eventType;

  @Prop({ type: Object, required: true })
  payload!: EventPayload;

  @Prop({ required: true, default: () => new Date() })
  timestamp!: Date;
}

export const ConversationEventSchema = SchemaFactory.createForClass(ConversationEvent);

ConversationEventSchema.index({ sessionId: 1, timestamp: -1 });