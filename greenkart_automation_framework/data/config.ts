export type Environment = 'dev' | 'staging' | 'prod';

export interface EnvConfig {
  baseUrl: string;
  timeouts: {
    action:     number;
    navigation: number;
    assertion:  number;
  };
}

const environments: Record<Environment, EnvConfig> = {
  dev: {
    baseUrl: 'http://localhost:4200/#/',
    timeouts: { action: 10_000, navigation: 30_000, assertion: 10_000 },
  },
  staging: {
    baseUrl: 'https://rahulshettyacademy.com/seleniumPractise/#/',
    timeouts: { action: 15_000, navigation: 45_000, assertion: 15_000 },
  },
  prod: {
    baseUrl: 'https://rahulshettyacademy.com/seleniumPractise/#/',
    timeouts: { action: 20_000, navigation: 60_000, assertion: 20_000 },
  },
};

const env = (process.env.TEST_ENV ?? 'staging') as Environment;
export const config: EnvConfig = environments[env];
