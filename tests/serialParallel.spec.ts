import { test, expect } from '@playwright/test';

test.describe('Default Execution', () => {

  test('Default Test 1', async () => {
    expect(true).toBeTruthy();
  });

  test('Default Test 2', async () => {
    expect(true).toBeTruthy();
  });
});

test.describe('Serial Execution', () => {

  test.describe.configure({ mode: 'serial' });

  test('Serial Test 1', async () => {
    expect(true).toBeTruthy();
  });

  test('Serial Test 2', async () => {
    expect(true).toBeTruthy();
  });
});

test.describe('Parallel Execution', () => {

  test.describe.configure({ mode: 'parallel' });

  test('Parallel Test 1', async () => {
    expect(true).toBeTruthy();
  });

  test('Parallel Test 2', async () => {
    expect(true).toBeTruthy();
  });
});