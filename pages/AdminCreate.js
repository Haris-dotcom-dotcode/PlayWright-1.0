import { expect } from "@playwright/test";

export class AdminCreate {
  constructor(page) {
    this.page = page;

    // --- Navigation ---
    this.pimMenu = page.getByText('PIM', { exact: true });
    this.addBtn = page.getByRole('button', { name: 'Add' });

    // --- Form fields ---
    this.firstNameField = page.locator('[name="firstName"]')
    this.lastNameField = page.locator('[name="lastName"]')
    this.saveBtn = page.getByRole('button', { name: 'Save' });

    // --- Success / verification ---
    // this.successMsg = page.getByText('Success', { exact: true });
    this.successMsg = page.getByText('Successfully Saved');
  }

  // --- Modular steps ---
  async openPIMMenu() {
    await this.pimMenu.waitFor({ state: 'visible', timeout: 60000 });
    await this.pimMenu.click();
    console.log("we are in PIM");
  }

  async clickAdd() {
    // await this.addBtn.waitFor({ state: 'visible', timeout: 80000 });
    await this.addBtn.click();
    console.log("we clicked add btn in PIM");
  }

  async fillEmployeeForm(employeeData) {
    await this.firstNameField.fill(employeeData.firstName);
    await this.lastNameField.fill(employeeData.lastName);
    console.log("we filled data in PIM");
  }

  async saveEmployee() {
    await this.saveBtn.click();
    console.log("we clicked save btn in PIM");
  }

  async verifySuccessMessage() {
    await this.successMsg.waitFor({ state: 'visible', timeout: 70000 });
  
    const message = await this.successMsg.textContent();
    console.log(message);
    await this.successMsg.waitFor({ state: 'hidden' });
  }

  async verifyPersonalInfoPage(employeeFullName) {
    const heading = this.page.getByRole('heading', { name: employeeFullName });
    await heading.waitFor({ state: 'visible', timeout: 80000 });
    await heading.click(); // optional confirmation
  }

  // --- Wrapper function: call this in test ---
  async performCreateRecord() {
    const employeeData = {
      firstName: "Haris",
      lastName: "WorkMail",
      fullName: "Haris WorkMail",
    };

    await this.openPIMMenu();
    await this.clickAdd();
    await this.fillEmployeeForm(employeeData);
    await this.saveEmployee();
    await this.verifySuccessMessage();
    await this.verifyPersonalInfoPage(employeeData.fullName);
  }
}