import { expect } from "@playwright/test";

export class AdminEdit {
  constructor(page) {
    this.page = page;
  }

  // --- Navigate to PIM ---
  async openPIM() {
    const pimMenu = this.page.getByRole('link', { name: 'PIM' });
    await expect(pimMenu).toBeVisible({ timeout: 30000 });
    await pimMenu.click();
    console.log("PIM opened");
  }

  // --- Select first employee ---
  async selectFirstEmployee() {
    // --- CHANGE: use second row explicitly to skip header ---
    const firstEmployeeRow = this.page.locator('div[role="row"]').nth(1);

    await expect(firstEmployeeRow).toBeVisible({ timeout: 80000 });

    // --- CHANGE: wait for navigation after clicking row ---
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      firstEmployeeRow.click()
    ]);

    console.log("employee edit option clicked");
  }

  // --- Edit middle name of the employee ---
  async editMiddleName(newMiddleName) {
    const middleNameField = this.page.getByRole('textbox', { name: 'Middle Name' });
    const employeeFullNameHeading = this.page.getByText('Employee Full NameEmployee');

    // --- CHANGE: ensure field is visible after page navigation ---
    await expect(middleNameField).toBeVisible({ timeout: 80000 });
    await middleNameField.click();
    await middleNameField.fill(newMiddleName);

    // Move focus away to trigger any blur events
    await employeeFullNameHeading.click();
  }

  // --- Save changes ---
  async saveChanges() {
    const saveBtn = this.page.getByRole('button', { name: 'Save' }).first();
    const successMsg = this.page.getByText('Success', { exact: true });

    await saveBtn.click();
    await expect(successMsg).toBeVisible({ timeout: 30000 });
    await successMsg.click(); // optional dismiss
  }

  // --- Go back to employee list ---
  async openEmployeeList() {
    const employeeListLink = this.page.getByRole('link', { name: 'Employee List' });
    await expect(employeeListLink).toBeVisible({ timeout: 30000 });
    await employeeListLink.click();
  }

  // --- Verify edited employee exists ---
  async verifyEditedEmployee(newMiddleName) {
    const editedEmployee = this.page.getByText(newMiddleName);
    await expect(editedEmployee).toBeVisible({ timeout: 40000 });
    await editedEmployee.click();
  }

  // --- Wrapper: Full Edit Flow ---
  async performEdit() {
    const editData = {
      newMiddleName: 'edited record'
    };

    await this.openPIM();
    await this.selectFirstEmployee();   // will edit second row now
    await this.editMiddleName(editData.newMiddleName);
    await this.saveChanges();
    await this.openEmployeeList();
    await this.verifyEditedEmployee(editData.newMiddleName);
  }
}