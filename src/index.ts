import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';



dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());





// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'backstage-gen-12',
    timestamp: new Date().toISOString()
  });
});

// Ready check endpoint (for Kubernetes)
app.get('/ready', async (req, res) => {
  try {
    
    
    res.json({ status: 'ready' });
  } catch (error) {
    res.status(503).json({ status: 'not ready', error: String(error) });
  }
});

// Example API endpoint
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from backstage-gen-12!' });
});

// Start server only if this file is run directly (not imported for testing)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`backstage-gen-12 listening on port ${PORT}`);
  });
}

export default app;
