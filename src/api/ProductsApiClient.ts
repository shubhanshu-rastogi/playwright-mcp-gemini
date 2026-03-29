import { ApiClientBase } from './ApiClientBase';

export class ProductsApiClient extends ApiClientBase {
  /**
   * Assume REST endpoint for products: /api/products
   * (Placeholder method since the target app may not expose public APIs)
   */
  async getProducts() {
    const response = await this.get('/api/products');
    return this.parseJson(response);
  }

  async getProductById(id: string) {
    const response = await this.get(`/api/products/${id}`);
    return this.parseJson(response);
  }
}
