import type { Address } from 'viem';
import type { Consolidation } from '../types/validators';

/** Validators that receive another validator's stake, each listed once. Self consolidations move no stake. */
export function getMergeTargets(
	consolidations: Consolidation[],
): { index: number; pubkey: Address }[] {
	const targets = new Map(
		consolidations
			.filter((c) => c.sourceIndex !== c.targetIndex)
			.map((c) => [c.targetIndex, c.targetKey]),
	);
	return [...targets].map(([index, pubkey]) => ({ index, pubkey }));
}
