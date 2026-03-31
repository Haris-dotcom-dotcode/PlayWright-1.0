import { expect } from "@playwright/test";

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByRole('textbox', { name: 'Username' });
    this.password = page.getByRole('textbox', { name: 'Password' });
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' })
  }

  async goto() {
    await this.page.goto("/");
  }

  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }



  async performLogin(user, pass) {
    await this.goto();
    await this.login(user, pass);
    await expect(this.page.getByRole('link', { name: 'PIM' })).toBeVisible({ timeout: 90000 });
    console.log("the control has logged in");
  }
}