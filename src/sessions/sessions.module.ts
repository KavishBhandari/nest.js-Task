import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SessionsService } from './sessions.service';
import { SessionsController } from './sessions.controller';
import { ConversationSession, ConversationSessionSchema } from 'src/database/models/conversationSession';
import { ConversationEvent, ConversationEventSchema } from 'src/database/models/conversationEvent';

@Module({
  imports: [
    MongooseModule.forFeature([
       {
        name: ConversationSession.name,
        schema: ConversationSessionSchema,
      },
      {
        name: ConversationEvent.name,
        schema: ConversationEventSchema,
      },
    ])
  ],
  controllers: [SessionsController],
  providers: [SessionsService],
})
export class SessionsModule { }
