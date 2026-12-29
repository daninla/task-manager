import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

// Frontend layers, from the lowest. A layer may import only from the ones before it.
const FRONTEND_LAYERS = ['shared', 'entities', 'features', 'pages', 'app'];

const layerBoundaries = FRONTEND_LAYERS.slice(0, -1).map((layer, index) => ({
  files: [`apps/frontend/src/${layer}/**/*.{ts,tsx}`],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: FRONTEND_LAYERS.slice(index + 1).map((upper) => ({
          group: [`@/${upper}/*`],
          message: `"${layer}" must not depend on "${upper}".`,
        })),
      },
    ],
  },
}));

export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/coverage/**',
      'playwright-report/**',
      'test-results/**',
      'apps/backend/src/generated/**',
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.strict,
  {
    languageOptions: { globals: globals.node },
    rules: {
      // NestJS modules are decorated classes without members.
      '@typescript-eslint/no-extraneous-class': ['error', { allowWithDecorator: true }],
      'no-console': 'error',
    },
  },
  {
    files: ['apps/frontend/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended],
    languageOptions: { globals: globals.browser },
  },
  ...layerBoundaries,
);
