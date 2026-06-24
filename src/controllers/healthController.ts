import { Request, Response } from "express";
import { getHealth } from "../services/healthService";

export function getHealthStatus(_req: Request, res: Response) {
  res.json(getHealth());
}
