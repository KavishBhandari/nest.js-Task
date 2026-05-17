import { Injectable } from '@nestjs/common';
import { CreateSessionDto } from './dto/create-session.dto';
import { CreateEventDto } from "./dto/create-event.dto";
import dbHelper from '../common/dbHelper';
import { Model } from 'mongoose';
import { ConversationSession } from '../database/models/conversationSession';
import { InjectModel } from '@nestjs/mongoose/dist/common/mongoose.decorators';
import { sessionStatus, messages, statusCode } from "../utils/constants";
import { throwApiError } from '../utils/ApiError';
import { ConversationEvent } from "../database/models/conversationEvent";
import { Types } from 'mongoose';
import { UpdateSessionDto } from './dto/update-session.dto';

@Injectable()
export class SessionsService {

  constructor(
    @InjectModel(ConversationSession.name)
    private readonly sessionModel: Model<ConversationSession>,
    @InjectModel(ConversationEvent.name)
    private readonly eventModel: Model<ConversationEvent>,
  ) { }
  async createSession(createSessionDto: CreateSessionDto) {
    await dbHelper.createData(
      this.sessionModel,
      {
        status: createSessionDto.status ?? sessionStatus.INITIATED,
        sessionId: createSessionDto.sessionId,
        language: createSessionDto.language,
        startedAt: new Date(createSessionDto.startedAt),
        endedAt: createSessionDto.endedAt ? new Date(createSessionDto.endedAt) : null,
        metadata: createSessionDto.metadata
      },
      false
    );
  };

  async createEvent(createEventDto: CreateEventDto, sessionId: string) {
    const objectId = new Types.ObjectId(sessionId);
    await dbHelper.createData(
      this.eventModel,
      {
        ...createEventDto,
        sessionId: objectId
      },
      false
    );
  };

  async checkSessionExists(sessionId: string) {
    const session = await dbHelper.getData(
      this.sessionModel,
      { sessionId: sessionId },
      {},
      true
    );
    if (session) {
      throw throwApiError(messages.SESSION_ALREADY_EXISTS, statusCode.CONFLICT);
    };
    return;
  };

  async getSession(sessionId: string) {
    const session_id = new Types.ObjectId(sessionId);

    const session = await dbHelper.getData(
      this.sessionModel,
      { _id: session_id },
      {},
      true
    ) as (Document & ConversationSession & { _id: Types.ObjectId }) | null;;
    if (!session) {
      throw throwApiError(messages.SESSION_NOT_FOUND, statusCode.NOT_FOUND);
    };
    return session;
  };

  async getSessionWithAllEvents(sessionId: string, page: string, limit: string) {

    const sessionData = await this.getSession(sessionId);

    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);

    const skip = (pageNum - 1) * limitNum;

    const [events, totalEvents] = await Promise.all([
      dbHelper.getData(
        this.eventModel,
        { sessionId: sessionData?._id },
        {
          sort: { timestamp: 1 },
          skip,
          limit: limitNum,
          populate: {
            path: 'sessionId',
            model: ConversationSession.name,
          },
        },
        false
      ),
      this.eventModel.countDocuments({ sessionId: sessionData?._id }),
    ]);

    return {
      sessionData,
      events: events ?? [],
      pagination: {
        total: totalEvents,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(totalEvents / limitNum),
      },
    };
  };

  async updateSession(sessionId: string, updateSessionDto: UpdateSessionDto) {
    const objectId = new Types.ObjectId(sessionId);
    await dbHelper.updateData(
      this.sessionModel,
      { _id: objectId },
      {
        status: updateSessionDto.status,
        endedAt: new Date(updateSessionDto.endedAt),
      },
      false
    );
  };



};
