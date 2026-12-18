// pm2-Konfiguration für die VM. Startet das gebaute Backend, das auch die Oberfläche ausliefert.
module.exports = {
  apps: [
    {
      name: 'schoolmanager',
      cwd: './backend',
      script: 'dist/backend/src/server.js',
      node_args: '--env-file=.env',
      env: { NODE_ENV: 'production' },
    },
  ],
};
