export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'breaking-change-exclamation-mark': [2, 'always'],
    'header-max-length': [2, 'always', 60],
    'scope-empty': [2, 'never'],
    'body-max-line-length': [2, 'always', 60],
    'footer-max-line-length': [2, 'always', 60],
  },
};
