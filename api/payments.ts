import { Request, Response } from 'express';

export default function paymentsHandler(req: Request, res: Response) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // Simulate processing payment
  res.status(200).json({
    status: 'Completed',
    transactionId: 'TXN-123'
  });
}
