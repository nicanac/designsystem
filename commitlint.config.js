const chalk = require('chalk');

const errorFormatter = (results) => {
    return results
        .filter(result => result.errors.length > 0)
        .map(result => {
            const errors = result.errors.map(error => {
                return chalk.red(`✖ ${error.message}`);
            });
            return `${chalk.red('✖')} ${chalk.bold(result.input)}\n${errors.join('\n')}`;
        })
        .join('\n\n');
};

module.exports = {
    extends: ['@commitlint/config-conventional'],
    rules: {
        'type-enum': [2, 'always', [
            'build', 'chore', 'ci', 'docs', 'feat', 'fix', 'perf', 'refactor', 'revert', 'style', 'test'
        ]],
        'type-case': [2, 'always', 'lower-case'],
        'subject-case': [2, 'never', ['sentence-case', 'start-case', 'pascal-case', 'upper-case']],
        'header-max-length': [2, 'always', 72]
    },
    formatter: errorFormatter,
};
