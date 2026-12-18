type LocalEnv = { [key: string]: string | undefined };

export function readLocalPort(
  value: string | undefined,
  variable: string,
  fallback: number,
): number;
export function readApiPort(env: LocalEnv): number;
export function readLocalPorts(env: LocalEnv): { apiPort: number; webPort: number };
