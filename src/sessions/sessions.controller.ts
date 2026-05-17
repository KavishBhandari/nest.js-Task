import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { SessionsService } from './sessions.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { CreateEventDto } from './dto/create-event.dto';
import ResponseHelper from '../common/responseHelper';
import { messages } from '../utils/constants';
import { UpdateSessionDto } from './dto/update-session.dto';

@Controller('sessions')
export class SessionsController {
  constructor(private readonly sessionsService: SessionsService) { }

  @Post()
  async createSession(@Body() createSessionDto: CreateSessionDto) {
    await this.sessionsService.checkSessionExists(createSessionDto.sessionId);
    await this.sessionsService.createSession(createSessionDto);
    return ResponseHelper.sendSuccessResponse(messages.SESSION_CREATED, {});
  };

  @Post(':sessionId/events')
  async createEvent(
    @Param('sessionId') sessionId: string,
    @Body() createEventDto: CreateEventDto,
  ) {
    await this.sessionsService.createEvent(createEventDto, sessionId);
    return ResponseHelper.sendSuccessResponse(messages.EVENT_CREATED, {});
  };

  @Get(':sessionId')
  async getSessionWithAllEvents(
    @Param('sessionId') sessionId: string,
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
  ) {

    const sessionWithEvents = await this.sessionsService.getSessionWithAllEvents(sessionId, page, limit);
    return ResponseHelper.sendSuccessResponse(
      messages.SESSION_FETCHED_SUCCESS,
      sessionWithEvents,
    );
  };


  @Post(':sessionId/complete')
  async updateSession(
    @Param('sessionId') sessionId: string,
    @Body() updateSessionDto: UpdateSessionDto,
  ) {
    await this.sessionsService.updateSession(sessionId, updateSessionDto);
  };
};
