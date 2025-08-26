import type { TestResult } from '@/types';

const genId = () => Math.random().toString(36).substring(2, 9);
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function runTest(
  code: string,
  doc: Document,
  onResult: (result: TestResult) => void
): Promise<TestResult[]> {
  let finalResults: TestResult[] = [];
  
  const log = (action: string, status: TestResult['status'], details: string = '') => {
    const result: TestResult = { id: genId(), action, status, details, timestamp: Date.now() };
    finalResults.push(result);
    onResult(result);
  };

  const By = {
    id: (id: string) => `#${id}`,
    css: (selector: string) => selector,
  };

  const createWebElement = (element: HTMLElement, selector: string) => ({
    async click() {
      log(`Click element`, 'info', `Selector: ${selector}`);
      element.focus();
      element.click();
      await sleep(300);
      log(`Click element`, 'pass', `Clicked on ${selector}`);
    },
    async sendKeys(text: string) {
      log(`Send keys to element`, 'info', `Selector: ${selector}, Text: "${text}"`);
      const inputEl = element as HTMLInputElement | HTMLTextAreaElement;
      inputEl.value = text;
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
      inputEl.dispatchEvent(new Event('change', { bubbles: true }));
      await sleep(300);
      log(`Send keys to element`, 'pass', `Entered text into ${selector}`);
    },
    async getText() {
      return element.innerText;
    },
  });

  const driver = {
    async get(url: string) {
      log(`Navigate to URL`, 'info', `URL: ${url}`);
      await sleep(500);
      log(`Navigate to URL`, 'pass', `Navigation to ${url} simulated.`);
    },
    async findElement(selector: string) {
      log(`Find element`, 'info', `Selector: ${selector}`);
      await sleep(200);
      const element = doc.querySelector<HTMLElement>(selector);
      if (element) {
        log(`Find element`, 'pass', `Found element with selector: ${selector}`);
        return createWebElement(element, selector);
      } else {
        log(`Find element`, 'fail', `Element not found with selector: ${selector}`);
        throw new Error(`Element not found: ${selector}`);
      }
    },
    async wait(conditionFn: () => Promise<boolean>, timeout: number) {
        log('Wait for condition', 'info', `Timeout: ${timeout}ms`);
        const startTime = Date.now();
        while (Date.now() - startTime < timeout) {
            if (await conditionFn()) {
                log('Wait for condition', 'pass', 'Condition met');
                return;
            }
            await sleep(100);
        }
        log('Wait for condition', 'fail', 'Timeout exceeded');
        throw new Error('Wait timed out');
    }
  };

  log('Test Execution Started', 'info');

  const fullCode = `
    try {
      ${code}
    } catch (error) {
      log('Execution Error', 'fail', error.message);
      throw error;
    }
  `;

  const testFn = new Function('driver', 'By', 'log', `return (async () => { ${fullCode} })();`);

  try {
    await testFn(driver, By, log);
    const lastResult = finalResults[finalResults.length - 1];
    if(lastResult.status !== 'fail'){
        log('Test Execution Finished', 'pass', 'All steps completed successfully.');
    }
  } catch (e: any) {
    console.error('Test runner error:', e);
    // Error is already logged inside the executed code's catch block.
  }

  return finalResults;
}
