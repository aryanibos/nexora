const ports = Object.freeze({ api: 4174, web: 4173 });

export function readLocalPort(value, variable, fallback) {
  if (value === undefined) return fallback;
  if (value.length < 1 || value.length > 5 || /[^0-9]/.test(value) || Number(value) > 65535) {
    throw new Error(variable + " must be an integer from 0 to 65535.");
  }
  return Number(value);
}

export function readApiPort(env) {
  return readLocalPort(env.NEXORA_API_PORT, "NEXORA_API_PORT", ports.api);
}

export function readLocalPorts(env) {
  const apiPort = readApiPort(env);
  const webPort = readLocalPort(env.NEXORA_WEB_PORT, "NEXORA_WEB_PORT", ports.web);
  if (apiPort !== 0 && webPort === apiPort) throw new Error("Use different API and web ports.");
  return { apiPort, webPort };
}
