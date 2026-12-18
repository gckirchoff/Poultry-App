import type { Bird } from '../constants';

export interface BirdTableProps {
	birds: Bird[];
	removeBird: (birdIndex: number) => void;
}
