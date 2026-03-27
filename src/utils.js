function getTargetFromString (target) {
  const colonPosition = target.indexOf(':');
  let host = '127.0.0.1';
  let port = 8080;

  if (colonPosition > -1) {
    host = target.substring(0, colonPosition) || host;
    port = target.substring(colonPosition + 1) || port;
  } else {
    host = target;
  }

  return {
    host: host,
    port: port,
  };
}

module.exports = { getTargetFromString };
