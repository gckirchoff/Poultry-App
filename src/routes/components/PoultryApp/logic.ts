import { birdStats, type Bird, type BirdSpecies, type TimePeriod } from './constants';

export const calculateTotalEggs = (birds: Bird[], reportWindow: TimePeriod) => {
	const eggs = birds.reduce(
		(acc, bird) => {
			if (!bird.isLaying) {
				return acc;
			}
			const stats = birdStats[bird.species as BirdSpecies];
			const chickenEggEquivalence = stats.eggWeightOz / birdStats.chicken.eggWeightOz;

			acc.total += reportWindow.converter(stats.eggsPerWeek);
			acc.chickenEggsWorth += reportWindow.converter(stats.eggsPerWeek * chickenEggEquivalence);
			return acc;
		},
		{ total: 0, chickenEggsWorth: 0 }
	);

	return eggs;
};
