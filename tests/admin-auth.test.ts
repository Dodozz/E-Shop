import assert from "node:assert/strict";
import test from "node:test";
import {
  createAdminSession,
  getDemoAdminCredentials,
  validateAdminCredentials,
} from "@/services/admin-auth";

test("validates demo admin credentials", () => {
  const demo = getDemoAdminCredentials();

  assert.equal(validateAdminCredentials(demo), true);
  assert.equal(
    validateAdminCredentials({
      email: demo.email,
      password: "incorrecta",
    }),
    false,
  );
});

test("creates normalized admin session", () => {
  const session = createAdminSession({
    email: "ADMIN@ESHOP.LOCAL",
    password: "demo1234",
  });

  assert.equal(session.email, "admin@eshop.local");
  assert.equal(session.name, "Admin Demo");
  assert.match(session.loggedInAt, /^\d{4}-\d{2}-\d{2}T/);
});
