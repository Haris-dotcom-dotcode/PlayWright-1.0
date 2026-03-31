import { expect } from "@playwright/test";

export class AdminUtilities {
  constructor(page) {
    this.page = page;

    // ---------- DROPDOWN ----------
    this.pimMenu = page.getByRole('link', { name: 'PIM' });
    this.jobTitleDropdown = page.getByText('-- Select --').nth(1);
    this.dropdownOption = page.getByText('Chief Executive Officer');

    // ---------- DOWNLOAD ----------
    this.myInfo = page.getByRole('link', { name: 'My Info' });
    this.downloadBtn = page.getByRole('button').filter({ hasText: /^$/ }).nth(4);

    // ---------- TOGGLE ----------
    this.addEmployeeBtn = page.getByRole('button', { name: ' Add' });
    this.createLoginToggleSection = page.locator('div').filter({ hasText: /^Create Login Details$/ });
    this.toggleSwitch = page.locator('.oxd-switch-input');

    this.usernameField = page.getByText('Username');
  }

// ---------- DROPDOWN ----------
async accessDropdown() {
    // Navigate to PIM menu
    await this.pimMenu.click();
  
    // Open Job Title dropdown
    await this.jobTitleDropdown.click();
  
    // Select "Chief Executive Officer" option
    const option = this.page.getByRole('option', { name: 'Chief Executive Officer' });
    await option.click();
  
    // Wait up to 10 seconds for the selected option to appear in the dropdown
    await this.page.getByText('Chief Executive Officer', { exact: true }).waitFor({ state: 'visible', timeout: 10000 });
  
    // Assertion: verify selected option is visible
    await expect(this.page.getByText('Chief Executive Officer', { exact: true })).toBeVisible();
  }

  // ---------- DOWNLOAD ----------
  async downloadPDF() {
    await this.myInfo.click();
  
    const downloadPromise = this.page.waitForEvent('download');
    await this.downloadBtn.click();
  
    const download = await downloadPromise;
    const fileName = await download.suggestedFilename();
  
    const filePath = `./downloads/${fileName}`;
    await download.saveAs(filePath);
  
    console.log("Downloaded file saved at:", filePath);
  }

  // ---------- TOGGLE ----------
  async performToggle() {

    await this.pimMenu.click();
  
    await this.addEmployeeBtn.click();
  
    await this.createLoginToggleSection.click();
    // OFF
    await expect(this.usernameField).toBeHidden();
    
    await this.toggleSwitch.click();
    // ON
    await expect(this.usernameField).toBeVisible();
  }

  // ---------- WRAPPER ----------
  async performUtilityActions() {

    await this.accessDropdown();

    await this.downloadPDF();

    await this.performToggle();

  }
}