const app = require('./src/app');
const env = require('./src/config/env');
const db = require('./src/config/database');

const startServer = async () => {
  try {
    // We will not test the DB connection to allow the server to start
    // even if the DB is not fully configured yet, so it can be tested locally
    // If you want to require DB to start, uncomment below:
    // const res = await db.query('SELECT NOW()');
    // console.log('Connected to Database at:', res.rows[0].now);
    
    app.listen(env.port, () => {
      console.log(`Server is running on port ${env.port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
