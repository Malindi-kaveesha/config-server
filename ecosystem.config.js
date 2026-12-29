module.exports = {
  apps: [
    {
      name: 'config-server',
      script: 'java',
      args: '-jar target/config-server-1.0.0.jar',
      cwd: __dirname,
      env: {
        CONFIG_PROFILE: 'git',
        CONFIG_GIT_URI: 'https://github.com/Malindi-kaveesha/backend-platform.git',
      },
      autorestart: true,
      min_uptime: '10s',
      max_restarts: 20,
      restart_delay: 5000,
      max_memory_restart: '512M',
      out_file: '/var/log/pm2/config-server-out.log',
      error_file: '/var/log/pm2/config-server-error.log',
      merge_logs: true,
      time: true,
    },
  ],
};
