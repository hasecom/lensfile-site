/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: { '@': path.resolve(import.meta.dirname, 'src') },
	},
	server: { port: 8766, host: true },
	preview: { port: 8766, host: true },
	test: { environment: 'node' },
});
