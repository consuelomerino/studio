import { Test } from '@/types';

export const DEFAULT_TESTS: Test[] = [
  {
    id: 'test-1',
    name: 'Successful Login',
    description: 'Verifies that a user can log in with correct credentials.',
    code: `// This test signs in to the demo site with correct credentials
// and checks for the welcome message.

await driver.get('http://localhost:3000/demo');

const emailField = await driver.findElement(By.id('email'));
await emailField.sendKeys('test@example.com');

const passwordField = await driver.findElement(By.id('password'));
await passwordField.sendKeys('password123');

const loginButton = await driver.findElement(By.id('login-button'));
await loginButton.click();

// Wait for welcome message to appear
await driver.wait(async () => {
    const welcomeHeader = await driver.findElement(By.id('welcome-header'));
    return (await welcomeHeader.getText()) === 'Welcome, test@example.com!';
}, 5000);
`,
  },
  {
    id: 'test-2',
    name: 'Failed Login',
    description: 'Ensures the login fails with incorrect credentials.',
    code: `// This test attempts to sign in with incorrect credentials
// and verifies that an error message is displayed.

await driver.get('http://localhost:3000/demo');

const emailField = await driver.findElement(By.id('email'));
await emailField.sendKeys('wrong@example.com');

const passwordField = await driver.findElement(By.id('password'));
await passwordField.sendKeys('wrongpassword');

const loginButton = await driver.findElement(By.id('login-button'));
await loginButton.click();

// Wait for error message to appear
await driver.wait(async () => {
    const loginMessage = await driver.findElement(By.id('login-message'));
    return (await loginMessage.getText()) === 'Invalid email or password.';
}, 5000);
`,
  },
  {
    id: 'test-3',
    name: 'Element Not Found',
    description: 'A test that is designed to fail by looking for a non-existent element.',
    code: `// This test is expected to fail because it looks for
// an element that does not exist on the page.

await driver.get('http://localhost:3000/demo');

// This element does not exist
const nonExistentElement = await driver.findElement(By.id('non-existent-element'));
await nonExistentElement.click();
`,
  },
];
