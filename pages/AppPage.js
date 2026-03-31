// import { expect } from "@playwright/test";

// export class AppPage {
//     constructor(page) {
//       this.page = page;
  
//       // =========================
//       // ===== LOGIN SECTION =====
//       // =========================
//       this.username = page.getByRole('textbox', { name: 'Username' });
//       this.password = page.getByRole('textbox', { name: 'Password' });
//       this.loginBtn = page.getByRole('button', { name: 'Login' });
  
//       // =============================
//       // ===== DASHBOARD SECTION =====
//       // =============================
//       this.sidePanel = page.locator('div.oxd-sidepanel-body');
//       this.menuItems = page.locator('a.oxd-main-menu-item');
  
//       this.expectedMenu = [
//         'Admin',
//         'PIM',
//         'Recruitment',
//         'My Info',
//         'Performance',
//         'Dashboard',
//         'Directory',
//         'Maintenance',
//         'Claim',
//         'Buzz',
//       ];
//     }
  
//     // =========================
//     // ===== LOGIN METHODS =====
//     // =========================
  
//     async goto() {
//       await this.page.goto('/');
//     }
  
//     async enterUsername(user) {
//       await this.username.fill(user);
//     }
  
//     async enterPassword(pass) {
//       await this.password.fill(pass);
//     }
  
//     async clickLogin() {
//       await this.loginBtn.click();
//     }
  
//     async login(user, pass) {
//       await this.enterUsername(user);
//       await this.enterPassword(pass);
//       await this.clickLogin();
//     }
  
//     // =============================
//     // ===== DASHBOARD METHODS =====
//     // =============================
  
//     async waitForDashboard() {
//         await this.page.waitForURL('**/dashboard/index');
//         await expect(this.sidePanel).toBeVisible();
//       }
  
//     async getMenuTexts() {
//       return await this.menuItems.allTextContents();
//     }
  
//     async validateMenu() {
//       const menuTexts = await this.getMenuTexts();
  
//       for (let i = 0; i < this.expectedMenu.length; i++) {
//         if (menuTexts[i].trim() !== this.expectedMenu[i]) {
//           throw new Error(
//             `Menu mismatch at index ${i}: Expected "${this.expectedMenu[i]}", but got "${menuTexts[i]}"`
//           );
//         }
//       }
//     }
  
//     // =============================
//     // ===== FULL FLOW METHOD =====
//     // =============================
  
//     async loginAndValidate(user, pass) {
//       await this.goto();
//       await this.login(user, pass);
//       await this.waitForDashboard();
//       await this.validateMenu();
//     }
//   }