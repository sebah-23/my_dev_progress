import dotenv from 'dotenv';
import express from 'express';
import { db } from './db/db.config.js';
import { mainRouter } from './src/api/routes.js';


dotenv.config();

const app = express();
const port = process.env.PORT || 3799;

app.use(express.json());
app.use('/api', mainRouter);



// Verify the DB connection before accepting traffic, then start listening
const startServer = async () => {
  try {
    // Grab a connection from the pool to prove the DB is reachable...
    const connection = await db.getConnection();
    // ...then immediately return it to the pool
    connection.release();
    app.listen(port, () => {
      console.log(`RAG demo server running at http://localhost:${port}`);
    });
  } catch (error) {
    // Fail fast: if MySQL is unreachable, don't start a broken server
    console.error(
      'Failed to connect to MySQL. Server not started.',
      error.message,
    );
    process.exit(1);
  }
};

startServer();
