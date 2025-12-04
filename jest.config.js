module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src', '<rootDir>'],
  testMatch: ['**/*.test.ts'],
  collectCoverageFrom: [
    'src/**/*.ts',
    'server.ts',
    '!src/**/*.d.ts',
    '!**/*.test.ts'
  ],
  moduleFileExtensions: ['ts', 'js', 'json'],
  verbose: true
};
