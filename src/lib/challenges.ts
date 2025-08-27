
import { Test } from '@/types';

export const DEFAULT_CHALLENGES: Test[] = [
  {
    id: 'challenge-1',
    name: 'Navigate and Click',
    description: 'Find the login button and click on it.',
    code: `// Challenge: Find the login button on the page and click it.
// The button has an ID of 'login-button'.
// Good luck!

await driver.get('http://localhost:3000/demo');

// Your code goes here
`,
  },
  {
    id: 'challenge-2',
    name: 'Fill and Submit Form',
    description: 'Enter credentials and submit the login form.',
    code: `// Challenge: Fill the email and password fields, then click login.
// Email: test@example.com
// Password: password123

await driver.get('http://localhost:3000/demo');

// Your code goes here
`,
  },
  {
    id: 'challenge-3',
    name: 'Verify Text After Action',
    description: 'Log in and verify the welcome message.',
    code: `// Challenge: Log in and then verify the welcome message appears.
// The welcome message header has an ID of 'welcome-header' and
// should contain the text 'Welcome, test@example.com!'.

await driver.get('http://localhost:3000/demo');

// Your code for logging in goes here


// Your code for verifying the text goes here
`,
  },
];
