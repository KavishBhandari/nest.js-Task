class ResponseHelper {
  sendSuccessResponse<T extends object>(message: string, data: T | T[]) {
    return {
      success: true,
      message,
      data,
    };
  }

  sendErrorResponse<T extends object>(message: string, data: T | T[]) {
    return {
      success: false,
      message,
      data,
    };
  }
};

export default new ResponseHelper();