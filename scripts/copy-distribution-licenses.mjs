import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptPath = fileURLToPath(import.meta.url);
const projectRoot = path.resolve(path.dirname(scriptPath), '..');

export async function copyDistributionLicenses() {
	const distRoot = path.join(projectRoot, 'dist');
	await fs.mkdir(distRoot, { recursive: true });
	for (const name of ['LICENSE', 'THIRD_PARTY_NOTICES.md', 'licenses']) {
		await fs.cp(path.join(projectRoot, name), path.join(distRoot, name), { recursive: true });
	}
}

if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
	await copyDistributionLicenses();
}
