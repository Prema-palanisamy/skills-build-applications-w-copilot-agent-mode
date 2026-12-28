import app from './app';
import { connectDatabase } from './config/database';

const port = 8000;
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName ? `https://${codespaceName}-8000.app.github.dev` : 'http://localhost:8000';

connectDatabase()
  .then(() => {
    console.log('Connected to octofit_db');
    app.listen(port, () => {
      console.log(`Octofit backend running on ${baseUrl}`);
    });
  })
  .catch((error: unknown) => {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  });
