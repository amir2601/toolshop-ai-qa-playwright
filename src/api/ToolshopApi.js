class ToolshopApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   * @param {string} [baseUrl]
   */
  constructor(request, baseUrl = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com') {
    this.request = request;
    this.baseUrl = baseUrl.replace(/\/$/, '');
  }

  authHeaders(token) {
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async registerUser(userData) {
    return this.request.post(`${this.baseUrl}/users/register`, { data: userData });
  }

  async login(email, password) {
    return this.request.post(`${this.baseUrl}/users/login`, {
      data: { email, password },
    });
  }

  async getMe(token) {
    return this.request.get(`${this.baseUrl}/users/me`, {
      headers: this.authHeaders(token),
    });
  }

  async logout(token) {
    return this.request.get(`${this.baseUrl}/users/logout`, {
      headers: this.authHeaders(token),
    });
  }

  async getUser(userId, token) {
    return this.request.get(`${this.baseUrl}/users/${userId}`, {
      headers: this.authHeaders(token),
    });
  }

  async forgotPassword(email) {
    return this.request.post(`${this.baseUrl}/users/forgot-password`, {
      data: { email },
    });
  }

  async getProducts(params = {}) {
    return this.request.get(`${this.baseUrl}/products`, { params });
  }

  async searchProducts(q) {
    return this.request.get(`${this.baseUrl}/products/search`, { params: { q } });
  }

  async getProduct(productId) {
    return this.request.get(`${this.baseUrl}/products/${productId}`);
  }

  async getProductSpecs(productId) {
    return this.request.get(`${this.baseUrl}/products/${productId}/specs`);
  }

  async getRelatedProducts(productId) {
    return this.request.get(`${this.baseUrl}/products/${productId}/related`);
  }

  async getCategoriesTree() {
    return this.request.get(`${this.baseUrl}/categories/tree`);
  }

  async getBrands() {
    return this.request.get(`${this.baseUrl}/brands`);
  }

  async createCart() {
    return this.request.post(`${this.baseUrl}/carts`, { data: {} });
  }

  async addToCart(cartId, productId, quantity = 1) {
    return this.request.post(`${this.baseUrl}/carts/${cartId}`, {
      data: { product_id: productId, quantity },
    });
  }

  async getCart(cartId) {
    return this.request.get(`${this.baseUrl}/carts/${cartId}`);
  }

  async updateCartQuantity(cartId, productId, quantity) {
    return this.request.put(`${this.baseUrl}/carts/${cartId}/product/quantity`, {
      data: { product_id: productId, quantity },
    });
  }

  async deleteCartItem(cartId, productId) {
    return this.request.delete(`${this.baseUrl}/carts/${cartId}/product/${productId}`);
  }

  async deleteCart(cartId) {
    return this.request.delete(`${this.baseUrl}/carts/${cartId}`);
  }

  async addFavorite(productId, token) {
    return this.request.post(`${this.baseUrl}/favorites`, {
      headers: this.authHeaders(token),
      data: { product_id: productId },
    });
  }

  async getFavorites(token) {
    return this.request.get(`${this.baseUrl}/favorites`, {
      headers: this.authHeaders(token),
    });
  }

  async getFavorite(favoriteId, token) {
    return this.request.get(`${this.baseUrl}/favorites/${favoriteId}`, {
      headers: this.authHeaders(token),
    });
  }

  async deleteFavorite(favoriteId, token) {
    return this.request.delete(`${this.baseUrl}/favorites/${favoriteId}`, {
      headers: this.authHeaders(token),
    });
  }

  async checkPayment(paymentMethod = 'cash-on-delivery', paymentDetails = {}) {
    return this.request.post(`${this.baseUrl}/payment/check`, {
      data: { payment_method: paymentMethod, payment_details: paymentDetails },
    });
  }

  async createInvoice(invoiceData, token) {
    return this.request.post(`${this.baseUrl}/invoices`, {
      headers: this.authHeaders(token),
      data: invoiceData,
    });
  }

  async createGuestInvoice(invoiceData) {
    return this.request.post(`${this.baseUrl}/invoices/guest`, {
      data: invoiceData,
    });
  }

  async getInvoices(token) {
    return this.request.get(`${this.baseUrl}/invoices`, {
      headers: this.authHeaders(token),
    });
  }

  async getInvoice(invoiceId, token) {
    return this.request.get(`${this.baseUrl}/invoices/${invoiceId}`, {
      headers: this.authHeaders(token),
    });
  }

  async downloadInvoicePdf(invoiceNumber, token) {
    return this.request.get(`${this.baseUrl}/invoices/${invoiceNumber}/download-pdf`, {
      headers: this.authHeaders(token),
    });
  }

  async sendMessage(messageData) {
    return this.request.post(`${this.baseUrl}/messages`, { data: messageData });
  }
}

module.exports = { ToolshopApi };
