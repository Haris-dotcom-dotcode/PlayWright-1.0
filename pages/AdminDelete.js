import { expect } from "@playwright/test";

export class AdminDelete {
  constructor(page) {
    this.page = page;

    // ---------- Navigation ----------
    this.pimMenu = page.getByRole('link', { name: 'PIM' });

    // ---------- Table ----------
    this.firstRowId = page.locator('.oxd-table-body .oxd-table-row').first().locator('div').nth(1);

    // ---------- Delete ----------
    this.deleteBtn = page.getByRole('button').filter({ hasText: /^$/ }).nth(4);
    this.confirmDelete = page.getByRole('button', { name: 'Yes, Delete' });

    // ---------- Search ----------
    this.searchIdField = page.getByRole('textbox').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });

    // ---------- Table Result ----------
    this.tableRows = page.locator('.oxd-table-body .oxd-table-row');
  }

  // ---------- Navigate to PIM ----------
  async openPIM() {
    await this.pimMenu.click();
  }

  // ---------- Capture Employee ID ----------
  async captureEmployeeId() {
    await this.firstRowId.waitFor({ state: 'visible', timeout: 40000 });

    const id = await this.firstRowId.textContent();
    return id.trim();
  }

  // ---------- Delete First Record ----------
  async deleteRecord() {
    await this.deleteBtn.click();
    await this.confirmDelete.click();
  }

  // ---------- Search by ID ----------
  async searchById(id) {
    await this.searchIdField.fill(id);
    await this.searchButton.click();
  }

  // ---------- Verify Record Deleted ----------
  async verifyRecordDeleted() {
    await expect(this.tableRows).toHaveCount(0);
  }

  // ---------- Wrapper Function ----------
  async performDeleteRecord() {

    await this.openPIM();

    const employeeId = await this.captureEmployeeId();

    await this.deleteRecord();

    await this.searchById(employeeId);

    await this.verifyRecordDeleted();
  }
}