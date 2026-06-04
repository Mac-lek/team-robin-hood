export class AuthPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByLabel(/email/i);
    this.passwordInput = page.getByLabel(/password/i);
    this.submitButton = page.getByRole('button', { name: /sign in|log in/i });
    this.errorMessage = page.getByRole('alert');
    this.forgotPasswordLink = page.getByRole('link', { name: /forgot.?password/i });
    this.signUpLink = page.getByRole('link', { name: /sign up|create account/i });
  }

  async goto() {
    await this.page.goto('/signin');
  }

  async signIn(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async signOut() {
    await this.page.getByRole('button', { name: /logout|sign out/i }).click();
  }
}
