import assert from 'node:assert/strict';
import test from 'node:test';
import { getMergeTargets } from './consolidation.ts';

const merge = (sourceIndex: number, targetIndex: number) => ({
	sourceIndex,
	sourceKey: `0x${sourceIndex}` as const,
	sourceBalance: 1n,
	targetIndex,
	targetKey: `0x${targetIndex}` as const,
	targetBalance: 1n,
});

test('every validator receiving stake needs confirmation, once', () => {
	const targets = getMergeTargets([merge(1, 900), merge(2, 900), merge(3, 3), merge(4, 3)]);
	assert.deepEqual(targets, [
		{ index: 900, pubkey: '0x900' },
		{ index: 3, pubkey: '0x3' },
	]);
});

test('a self consolidation alone needs no confirmation', () => {
	assert.equal(getMergeTargets([merge(1, 1)]).length, 0);
});
