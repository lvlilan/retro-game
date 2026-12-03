module.exports = {
  env: { browser: true, es2021: true, jest: true },
  extends: 'airbnb-base',
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  rules: {
    'no-alert': 'off',
    'no-plusplus': 'off',
    'class-methods-use-this': 'off',
    'linebreak-style': 'off',
    'no-restricted-syntax': 'off',
    'no-console': 'off',
    'no-param-reassign': ['error', { props: false }],
  },
};