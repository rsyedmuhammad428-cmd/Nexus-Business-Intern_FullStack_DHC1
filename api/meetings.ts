import { Request, Response } from 'express';
import clientPromise from './lib/mongodb.js';

export default async function meetingsHandler(req: Request, res: Response) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const meetingData = req.body;
    
    if (!meetingData.title || !meetingData.date) {
      return res.status(400).json({ message: 'Missing required fields: title and date' });
    }

    const client = await clientPromise;
    const db = client.db();
    const meetingsCollection = db.collection('meetings');

    const result = await meetingsCollection.insertOne({
      ...meetingData,
      createdAt: new Date(),
      status: 'scheduled'
    });

    res.status(201).json({
      message: 'Meeting created successfully',
      meetingId: result.insertedId
    });
  } catch (error) {
    console.error('Error creating meeting:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
