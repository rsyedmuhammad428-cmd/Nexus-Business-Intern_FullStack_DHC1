import { Request, Response } from 'express';

export default function videoHandler(req: Request, res: Response) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Generate a simple random room ID
  const roomID = `room-${Math.random().toString(36).substring(2, 9)}`;

  res.status(200).json({
    roomID,
    message: 'Video room created successfully'
  });
}
