
const { BasePage } = require('./BasePage');

class ContactPage extends BasePage {
  constructor(page) {
    super(page);

    this.addContactButton = page.locator('#add-contact');
    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.submitButton = page.locator('#submit');
    this.deleteButton = page.locator('#delete');
  }

  async openContactForm() {
    await this.addContactButton.click();
  }

  async createContact(firstName, lastName) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.submitButton.click();
  }

  async editContact(firstName, lastName) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.submitButton.click();
  }

  async deleteContact() {
    await this.deleteButton.click();
  }
}

module.exports = { ContactPage };
