import { app } from './app.js';
import { env } from './env.js';

app.listen(env.PORT, () => {
  console.log(`Backend läuft auf http://localhost:${env.PORT}`);
});
