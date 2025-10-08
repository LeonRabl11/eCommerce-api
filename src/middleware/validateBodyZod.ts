import type { RequestHandler } from 'express';
import type { ZodTypeAny, ZodIssue } from 'zod';
import { z } from 'zod';

const validateBodyZod =
  (zodSchema: ZodTypeAny, property: 'body' | 'params' | 'query' = 'body'): RequestHandler =>
  (req, _res, next) => {
    const result = zodSchema.safeParse(req[property]);
    if (!result.success) {
      const errors: string[] = result.error.issues.map((issue: ZodIssue) => 
        `${issue.path.join('.')} - ${issue.message}`
      );
      return next({ status: 400, message: errors.join(', ') });
    }
    req[property] = result.data;
    next();
  };

export default validateBodyZod;
