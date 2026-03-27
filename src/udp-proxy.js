const dgram = require('node:dgram');
const { getTargetFromString } = require('./utils.js');

function UDPProxy () {
  this.server = null;
  this.target = null;
  this.listeners = {};
  this.port = -1;
}

UDPProxy.prototype.bind = function (target) {
  const proxy = this;
  const listeners = this.listeners;
  this.target = target;
  this.server = dgram.createSocket('udp4');

  proxy.server.on('message', function (message, info) {
    listeners.message instanceof Function && listeners.message.call(proxy, message, info);

    const client = dgram.createSocket('udp4');

    client.send(message, 0, message.length, target.port, target.host, function (error) {
      if (error) {
        listeners.error instanceof Function && listeners.error.call(proxy, error);
      }
    });

    client.on('message', function (response) {
      proxy.server.send(response, 0, response.length, info.port, info.address);
      client.close();
    });
  });

  return this;
};

UDPProxy.prototype.listen = function (port) {
  const listeners = this.listeners;
  const proxy = this;
  this.port = port;

  server.bind(port, function () {
    listeners.listen instanceof Function && listeners.listen.call(proxy);
  });

  return this;
};

UDPProxy.prototype.on = function (listeners) {
  Object.assign(this.listeners, listeners);
  return this;
}

mdule.exports = { UDPProxy };
