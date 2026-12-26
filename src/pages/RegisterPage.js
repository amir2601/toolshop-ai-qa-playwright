class RegisterPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.dob = page.locator('[data-test="dob"]');
    this.street = page.locator('[data-test="street"]');
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.country = page.locator('[data-test="country"]');
    this.phone = page.locator('[data-test="phone"]');
    this.email = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');
    this.submitButton = page.locator('[data-test="register-submit"]');
    this.fieldErrors = page.locator('[data-test$="-error"]');
    this.registerError = page.locator('[data-test="register-error"]');
  }

  async goto() {
    await this.page.goto('/auth/register');
  }

  async register(user) {
    await this.firstName.fill(user.first_name);
    await this.lastName.fill(user.last_name);
    await this.dob.fill(user.dob);
    await this.street.fill(user.address.street);
    await this.houseNumber.fill('10');
    await this.postalCode.fill(user.address.postal_code);
    await this.city.fill(user.address.city);
    await this.state.fill(user.address.state);
    await this.country.selectOption(user.address.country);
    await this.phone.fill(user.phone);
    await this.email.fill(user.email);
    await this.password.fill(user.password);
    await this.submitButton.click();
  }
}

module.exports = { RegisterPage };
