class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.productTitles = page.locator('[data-test="product-title"]');
    this.productQuantities = page.locator('[data-test="product-quantity"]');
    this.productPrices = page.locator('[data-test="product-price"]');
    this.linePrices = page.locator('[data-test="line-price"]');
    this.cartTotal = page.locator('[data-test="cart-total"]');
    this.proceedStep1 = page.locator('[data-test="proceed-1"]');
    this.proceedStep2 = page.locator('[data-test="proceed-2"]');
    this.proceedStep3 = page.locator('[data-test="proceed-3"]');
    this.street = page.locator('[data-test="street"]');
    this.houseNumber = page.getByRole('textbox', { name: 'House number' });
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.paymentMethod = page.locator('[data-test="payment-method"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.paymentSuccess = page.locator('[data-test="payment-success-message"]');
    this.orderConfirmation = page.locator('#order-confirmation');
  }

  async goto() {
    await this.page.goto('/checkout');
  }
}

module.exports = { CheckoutPage };
