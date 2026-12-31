import { describe, test, expect } from 'vitest';

import { Flock } from './logic.svelte';

describe('Flock', () => {
	test('It can add a new bird', () => {
		const flock = new Flock();
		const startingLength = flock.birds.length;

		flock.addBird({ name: 'Test Bird', species: 'chicken', isLaying: true });

		expect(flock.birds.length).toBe(startingLength + 1);
		const lastBirdName = flock.birds.at(-1)?.name;
		expect(lastBirdName).toBe('Test Bird');
	});
});
