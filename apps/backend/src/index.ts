import { serve } from '@hono/node-server';
import { Hono } from 'hono';

const PORT = Number(process.env.PORT || 4000);

const app = new Hono();
app.get('/', (c) => c.text('Hono!'));

serve(
  {
    fetch: app.fetch,
    port: PORT,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
