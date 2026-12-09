export type NewBird = { name: string; species: string; isLaying: boolean };

export interface BirdFormProps {
	addBird: (newBird: NewBird) => void;
}
