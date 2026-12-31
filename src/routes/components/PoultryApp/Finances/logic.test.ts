import { describe, expect, test } from 'vitest';

import { timePeriods, type Bird } from '../constants';
import { calculateTotalEggs } from './logic';

describe('The behavior of calculateTotalEggs', () => {
	test('It returns 0 eggs when there are no birds', () => {
		const birds: Bird[] = [];
		const weekly = timePeriods[1];
		const whatWeWantToSee = { total: 0, chickenEggsWorth: 0 };

		const whatWeGot = calculateTotalEggs(birds, weekly);

		expect(whatWeGot).toStrictEqual(whatWeWantToSee);
	});

	test('It properly calculates 1 week of eggs for 1 chicken', () => {
		const birds: Bird[] = [
			{ species: 'chicken', name: 'TesteeMcGee', isLaying: true, id: 'test-id' }
		];
		const weekly = timePeriods[1];
		const want = { total: 5.5, chickenEggsWorth: 5.5 };

		const got = calculateTotalEggs(birds, weekly);

		expect(got).toStrictEqual(want);
	});

	const timePeriodSweepTests = [
		{
			label: 'daily',
			reportWindow: timePeriods[0],
			want: 5.5 / 7
		},
		{
			label: 'weekly',
			reportWindow: timePeriods[1],
			want: 5.5
		},
		{
			label: 'monthly',
			reportWindow: timePeriods[2],
			want: (5.5 * 52) / 12
		},
		{
			label: 'yearly',
			reportWindow: timePeriods[3],
			want: 5.5 * 52
		}
	];

	test.each(timePeriodSweepTests)(
		'1 chicken $label should lay $want eggs',
		({ reportWindow, want }) => {
			const got = calculateTotalEggs(
				[{ species: 'chicken', name: 'TesteeMcGee', isLaying: true, id: 'test-id' }],
				reportWindow
			);

			expect(got.total).toBe(want);
		}
	);
});
