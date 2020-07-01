module.exports = {
    apps : [{
      name      : 'MclubApi',
      script    : 'server.js',
      node_args : '-r dotenv/config',
      exec_mode : 'cluster',
      watch     : true
    }],
  }