import * as httpStatus from "http-status";
import type {
  Request,
  Response,
  NextFunction,
  RequestHandler,
  ErrorRequestHandler,
} from "express";

interface CustomError extends Error {
  status?: number;
  extra?: any;
}

// handle not found errors
export const notFound = (req:Request, res:Response, next:NextFunction) => {
  res.status(httpStatus.NOT_FOUND);
  res.json({
    success: false,
    message: "Requested Resource Not Found",
  });
  res.end();
};

// handle internal server errors
export const internalServerError = (err:CustomError, req:Request, res:Response, next:NextFunction) => {
  res.status(err.status || httpStatus.INTERNAL_SERVER_ERROR);
  res.json({
    message: err.message,
    extra: err.extra,
    errors: err,
  });
  res.end();
};
