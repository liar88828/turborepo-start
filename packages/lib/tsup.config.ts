import { defineConfig } from 'tsup'

export default defineConfig({
	entry: ['src/*.ts'],
	// format: ['esm'], // hanya ESM
	dts: true,
	outDir: 'dist',
	clean: true,
})
