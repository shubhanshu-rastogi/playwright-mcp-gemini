import { ApiClientBase } from './ApiClientBase';

export class CartApiClient extends ApiClientBase {
  /**
   * Assume REST endpoint: /api/cart
   * (Placeholder representing typical implementation)
   */
  async getCart() {
    const response = await this.get('/api/cart');
    return this.parseJson(response);
  }

  async addToCart(productId: string, quantity: number) {
    const response = await this.post('/api/cart/add', { productId, quantity });
    return this.parseJson(response);
  }
  
  async clearCart() {
    const response = await this.post('/api/cart/clear');
    return response;
  }
}
