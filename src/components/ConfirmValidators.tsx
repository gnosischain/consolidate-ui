import { ReactNode } from 'react';
import { Address } from 'viem';
import { CopyButton } from './CopyButton';

interface ConfirmValidatorsProps {
	title: string;
	validators: { index: number; pubkey: Address }[];
	confirmed: Set<number>;
	onChange: (confirmed: Set<number>) => void;
	children: ReactNode;
}

// A shared withdrawal address doesn't prove who holds the signing key, so only the user can vouch for a validator.
export function ConfirmValidators({
	title,
	validators,
	confirmed,
	onChange,
	children,
}: ConfirmValidatorsProps) {
	const toggle = (index: number, checked: boolean) => {
		const next = new Set(confirmed);
		if (checked) next.add(index);
		else next.delete(index);
		onChange(next);
	};

	return (
		<fieldset className="border-warning/50 mt-6 rounded-lg border p-4">
			<legend className="text-warning px-1 text-sm font-semibold">{title}</legend>
			<p className="text-base-content/70 text-xs">
				Anyone can create a validator with your withdrawal address and keep its signing key.{' '}
				{children}
			</p>
			<div className="mt-3 flex max-h-48 flex-col gap-y-3 overflow-y-auto">
				{validators.map(({ index, pubkey }) => (
					<div key={index} className="flex items-start gap-x-2">
						<label className="flex flex-1 cursor-pointer items-start gap-x-3 text-sm">
							<input
								type="checkbox"
								className="checkbox checkbox-primary checkbox-xs mt-0.5"
								checked={confirmed.has(index)}
								onChange={(e) => toggle(index, e.target.checked)}
							/>
							<span>
								I run validator #{index}
								<span className="block font-mono text-xs break-all opacity-70">{pubkey}</span>
							</span>
						</label>
						<CopyButton text={pubkey} />
					</div>
				))}
			</div>
		</fieldset>
	);
}
