import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "./LoginForm";
//testing block
test("user can type and submit form", async () => {

  render(<LoginForm />);

  const emailInput =
    screen.getByPlaceholderText("Email");

  const passwordInput =
    screen.getByPlaceholderText("Password");

  const button =
    screen.getByRole("button");

  await userEvent.type(
    emailInput,
    "test@gmail.com"
  );

  await userEvent.type(
    passwordInput,
    "123456"
  );

  await userEvent.click(button);

  expect(emailInput)
    .toHaveValue("");

  expect(passwordInput)
    .toHaveValue("");

});