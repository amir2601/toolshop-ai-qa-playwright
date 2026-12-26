class AccountPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="page-title"]');
    this.navMenu = page.locator('[data-test="nav-menu"]');
    this.navSignOut = page.locator('[data-test="nav-sign-out"]');
    this.navFavorites = page.locator('[data-test="nav-my-favorites"]');
    this.navInvoices = page.locator('[data-test="nav-my-invoices"]');
    this.navProfile = page.locator('[data-test="nav-my-profile"]');
  }

  async goto() {
    await this.page.goto('/account');
  }

  async signOut() {
    await this.navMenu.click();
    await this.navSignOut.click();
  }
}

module.exports = { AccountPage };
