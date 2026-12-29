<script lang="ts">
	import BirdForm, { type NewBird } from './BirdForm';
	import BirdTable from './BirdTable';
	import Finances from './Finances';

	let birds = $state([
		{ name: 'Frank', species: 'duck', isLaying: false, id: crypto.randomUUID() },
		{ name: 'Sally', species: 'chicken', isLaying: true, id: crypto.randomUUID() },
		{ name: 'Martha', species: 'turkey', isLaying: true, id: crypto.randomUUID() }
	]);

	const handleSubmit = (newBird: NewBird) => {
		const id = crypto.randomUUID();
		birds.push({
			...newBird,
			id
		});
	};

	const removeBird = (birdIndex: number) => {
		birds.splice(birdIndex, 1);
	};
</script>

<div class="container">
	<section>
		<BirdForm addBird={handleSubmit} />
	</section>
	<section>
		<BirdTable {birds} {removeBird} />
	</section>
	<section>
		<Finances {birds} />
	</section>
</div>

<style>
	.container {
		max-width: 1100px;
		margin: 0 auto;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	section {
		background-color: rgb(32, 32, 32);
		border: 1px solid rgb(60, 60, 60);
		border-radius: 14px;
		padding: 1rem;
	}
</style>
