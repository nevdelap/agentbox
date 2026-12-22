export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'body-max-line-length': [2, 'always', 60],
    'breaking-change-exclamation-mark': [2, 'always'],
    'footer-max-line-length': [2, 'always', 60],
    'header-max-length': [2, 'always', 60],
    'scope-empty': [2, 'never'],
  },
};
