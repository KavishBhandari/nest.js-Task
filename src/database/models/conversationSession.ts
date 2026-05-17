import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import type { SessionMetadata } from '../../interface/sessionMetadata';
import { sessionStatus } from '../../utils/constants';

@Schema({ collection: 'conversation_sessions' })
export class ConversationSession {
    @Prop({ required: true, enum: sessionStatus, default: sessionStatus.INITIATED })
    status!: sessionStatus;

    @Prop({ required: true })
    language!: string;

    @Prop({ required: true, default: () => new Date() })
    startedAt!: Date;

    @Prop({ type: Date, default: null })
    endedAt!: Date | null;

    @Prop({ type: Object })
    metadata?: SessionMetadata;

    @Prop({ required: true, unique: true, index: true })
    sessionId!: string;

};

export const ConversationSessionSchema = SchemaFactory.createForClass(ConversationSession);