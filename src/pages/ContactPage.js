class ContactPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.email = page.locator('[data-test="email"]');
    this.subject = page.locator('[data-test="subject"]');
    this.message = page.locator('[data-test="message"]');
    this.submitButton = page.locator('[data-test="contact-submit"]');
    this.messageError = page.locator('[data-test="message-error"]');
    this.successAlert = page.locator('.alert-success');
  }

  async goto() {
    await this.page.goto('/contact');
  }

  async submitContact({ firstName, lastName, email, subjectIndex = 1, message }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.subject.selectOption({ index: subjectIndex });
    await this.message.fill(message);
    await this.submitButton.click();
  }
}

module.exports = { ContactPage };
