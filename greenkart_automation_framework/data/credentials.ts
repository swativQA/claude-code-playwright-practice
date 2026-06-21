export interface Credentials {
  email:    string;
  password: string;
}

export function getTestCredentials(): Credentials {
  const email    = process.env.TEST_EMAIL;
  const password = process.env.TEST_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'TEST_EMAIL and TEST_PASSWORD must be set. ' +
      'Add them to .env (local) or to CI secrets (pipeline).',
    );
  }

  return { email, password };
}
