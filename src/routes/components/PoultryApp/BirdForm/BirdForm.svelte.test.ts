import { describe, expect, test, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page } from 'vitest/browser';

import BirdForm from './BirdForm.svelte';
import type { Bird } from '../constants';

describe('BirdForm Component', () => {
	test('Form starts out disabled', async () => {
		await render(BirdForm, { addBird: () => {} });
		const submitButton = page.getByRole('button');

		await expect.element(submitButton).toBeDisabled();
	});

	test('Can successfully submit a new bird', async () => {
		const mockAddBird = vi.fn();
		await render(BirdForm, { addBird: mockAddBird });

		const testName = 'Test Bird';

		const nameInput = page.getByLabelText(/name/i);
		await nameInput.fill(testName);

		const chickenRadioOption = page.getByRole('radio', { name: /chicken/i });
		await chickenRadioOption.click();

		const isLayingCheckbox = page.getByRole('checkbox');
		await isLayingCheckbox.click();

		const submitButton = page.getByRole('button');
		await submitButton.click();

		const submittedBird = mockAddBird.mock.lastCall?.[0] as Bird;
		expect(submittedBird.name).toBe(testName);
		expect(submittedBird.species).toBe('chicken');
		expect(submittedBird.isLaying).toBe(true);

		await expect.element(nameInput).toHaveValue('');
		await expect.element(chickenRadioOption).not.toBeChecked();
		await expect.element(isLayingCheckbox).not.toBeChecked();
	});
});
