// import { expect } from "@playwright/test";

// export class Home {
//   constructor(page) {
//     this.page = page;

//     // product on homepage
//     this.product = page.getByRole("link", { name: "Samsung galaxy s6" });
//     // product page validation
//     this.productHeading = page.getByRole("heading", {
//       name: "Samsung galaxy s6",
//     });
//     // add to cart
//     this.addToCart = page.getByRole("link", { name: "Add to cart" });
//     // cart navigation
//     this.cartLink = page.getByText('Cart', { exact: true });
//     // product validation inside cart
//     this.cartProduct = page
//       .locator("td")
//       .filter({ hasText: "Samsung galaxy s6" })
//       .first();
//   }

//   async openProduct() {
//     await this.product.click();
//   }

//   async validateProductPage() {
//     // Check that the heading is visible
//     await expect(this.productHeading).toBeVisible();

//     // Check only key text fragments instead of the whole description
//     await expect(this.page.locator('body')).toContainText('Samsung galaxy s6');
//     await expect(this.page.locator('body')).toContainText('$360');
//     await expect(this.page.locator('body')).toContainText('Product description');
  

//   }

//   async addProductToCart() {
//     // handle alert
//     this.page.once("dialog", async (dialog) => {
//       expect(dialog.message()).toContain("Product added.");
//       await dialog.accept();
//     });

//     await this.addToCart.click();
//   }

//   async openCart() {
//     await this.cartLink.click();
//   }

//   async validateProductInCart() {
//     await expect(this.cartProduct).toBeVisible();
//   }
// }
