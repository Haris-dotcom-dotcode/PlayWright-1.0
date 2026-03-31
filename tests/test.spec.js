import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { AdminCreate } from "../pages/AdminCreate";
import { AdminDelete } from "../pages/AdminDelete";
import { AdminEdit } from "../pages/AdminEdit";
import { AdminUtilities } from "../pages/AdminUtilities";

test.describe.serial("test order flow general", () => {
  test("Create Employee", async ({ page }) => {
    const login = new LoginPage(page);
    const create = new AdminCreate(page);
    const del = new AdminDelete(page);
    const edit = new AdminEdit(page);
    const util = new AdminUtilities(page);

    await login.performLogin("Admin", "admin123");
    await create.performCreateRecord();
  });

  test("Edit Employee", async ({ page }) => {
    const login = new LoginPage(page);
    const create = new AdminCreate(page);
    const del = new AdminDelete(page);
    const edit = new AdminEdit(page);
    const util = new AdminUtilities(page);

    await login.performLogin("Admin", "admin123");
    await edit.performEdit();
  });

  test("Delete Employee", async ({ page }) => {
    const login = new LoginPage(page);
    const create = new AdminCreate(page);
    const del = new AdminDelete(page);
    const edit = new AdminEdit(page);
    const util = new AdminUtilities(page);

    await login.performLogin("Admin", "admin123");
    await del.performDeleteRecord();
  });

  test("Utility Functions", async ({ page }) => {
    const login = new LoginPage(page);
    const create = new AdminCreate(page);
    const del = new AdminDelete(page);
    const edit = new AdminEdit(page);
    const util = new AdminUtilities(page);

    await login.performLogin("Admin", "admin123");
    await util.performUtilityActions();
  });


});