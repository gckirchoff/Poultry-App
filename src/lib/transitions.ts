import { linear } from 'svelte/easing';
import type { TransitionConfig } from 'svelte/transition';

type BlurParams = {
	duration?: number;
	delay?: number;
	maxBlur?: number;
	easing?: (t: number) => number;
};

export const blur = (node: HTMLElement, params?: BlurParams): TransitionConfig => {
	const originallySetOpacity = +getComputedStyle(node).opacity;

	const maxBlur = params?.maxBlur ?? 5;

	const stylesToHave = (fractionThrough: number, fractionLeft: number) => {
		return `opacity: ${fractionThrough * originallySetOpacity}; filter: blur(${fractionLeft * maxBlur}px)`;
	};

	return {
		css: stylesToHave,
		duration: params?.duration ?? 500,
		delay: params?.delay ?? 0,
		easing: params?.easing ?? linear
	};
};
