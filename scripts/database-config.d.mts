import type { PoolConfig } from "pg";
export function assertProjectLocalDatabase(env?: Record<string, string | undefined>): void;
export function databaseConfig(env?: NodeJS.ProcessEnv | Record<string, string | undefined>): PoolConfig;
