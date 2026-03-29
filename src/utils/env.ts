export class EnvStorage {
  static get BASE_URL(): string {
    return process.env.BASE_URL || 'https://rahulshettyacademy.com';
  }

  static get API_BASE_URL(): string {
    return process.env.API_BASE_URL || 'https://rahulshettyacademy.com';
  }
}
