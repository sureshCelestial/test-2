import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { createAppError } from './errorHandler';

export const validate = (schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      if (error instanceof Error) {
        const formattedErrors: Record<string, string[]> = {};
        try {
          const zodError = JSON.parse(error.message);
          if (Array.isArray(zodError)) {
            zodError.forEach((err: any) => {
              const path = err.path.join('.');
              if (!formattedErrors[path]) {
                formattedErrors[path] = [];
              }
              formattedErrors[path].push(err.message);
            });
          }
        } catch {
          formattedErrors.general = [error.message];
        }
        next(createAppError(400, 'VALIDATION_ERROR', 'Invalid input', formattedErrors));
      } else {
        next(error);
      }
    }
  };
};
