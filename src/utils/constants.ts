

export const messages = {
    SESSION_ALREADY_EXISTS: 'Session already exists.',
    SESSION_CREATED: 'Session created successfully.',
    EVENT_CREATED: 'Event created successfully.',
    SESSION_FETCHED_SUCCESS: 'Session fetched successfully.',
    SESSION_NOT_FOUND: 'Session not found.',
};

export const statusCode = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  PRECONDITION_FAILED: 412,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
}



export enum sessionStatus {
  INITIATED = 'initiated',
  ACTIVE = 'active',
  COMPLETED = 'completed',
  FAILED = 'failed',
};

export enum eventType {
  USER_SPEECH = 'user_speech',
  BOT_SPEECH = 'bot_speech',
  SYSTEM = 'system',
}
