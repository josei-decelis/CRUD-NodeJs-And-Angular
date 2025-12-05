import { Request, Response } from 'express';
import * as healthService from '../services/health.service';

export const getHealth = async (_req: Request, res: Response) => {
  const result = healthService.check();
  return res.json({ status: 'ok', message: result });
};
