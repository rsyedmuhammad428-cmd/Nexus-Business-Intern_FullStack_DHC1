import { MongoClient } from 'mongodb';

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const uri = process.env.MONGODB_URI;
const options = {
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 10000,
  family: 4, // Force IPv4
};

if (!process.env.MONGODB_URI) {
  throw new Error('Please add your Mongo URI to .env');
}

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === 'development') {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri!, options);
    global._mongoClientPromise = client.connect().catch(err => {
      console.error('Failed to connect to MongoDB (Development):', err.message);
      // Return a pending promise that will eventually fail, 
      // but don't let the initial unhandled rejection crash the process
      return Promise.reject(err);
    });
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri!, options);
  clientPromise = client.connect().catch(err => {
    console.error('Failed to connect to MongoDB (Production):', err.message);
    throw err;
  });
}

export default clientPromise;
