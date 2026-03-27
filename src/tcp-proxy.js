const net = require('node:net');
const { listeners } = require('node:process');

function TCPProxy () {
  this.server = null;
  this.target = null;
  this.listeners = {};
  this.port = -1;
}

TCPProxy.prototype.bind = function (target) {
  const proxy = this;
  const listeners = this.listeners;
  this.target = target;

  this.server = net.createServer(function (clientSocket) {
    const targetSocket = net.createConnection(target.port, target.host);
    clientSocket.pipe(targetSocket);
    targetSocket.pipe(clientSocket);

    function onError (error) {
      listeners.error instanceof Function && listeners.error.call(proxy, error);
    }

    clientSocket.on('error', onError);
    targetSocket.on('error', onError);
  });

  return this;
}

TCPProxy.prototype.listen = function (port) {
  const proxy = this;
  this.port = port;
  const listeners = this.listeners;

  this.server.listen(port, function () {
    listeners.listen instanceof Function && listeners.listen.call(proxy);
  });

  return this;
}

TCPProxy.prototype.on = function (listeners) {
  Object.assign(this.listeners, listeners);
  return this;
}
