# JavaScript Library Testing

[![GitHub Actions](https://github.com/Cathysalo/library-testing/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/Cathysalo/library-testing/actions)
[![Coverage Status](https://coveralls.io/repos/github/Cathysalo/library-testing/badge.svg?branch=main)](https://coveralls.io/github/Cathysalo/library-testing)

## Overview

This project contains unit tests for selected functions from the JavaScript utility library provided by Petri Rantanen.

The functions were prioritised using the MoSCoW method based on the requirements of Silka, a mobile personal safety application. The tests focus on functions related to input validation, text processing, phrase comparison, countdown management and GPS coordinate validation.

## Original Library

The tests use functions from the [original JavaScript utility library](https://github.com/petri-rantanen/AT00CK37-3004).

## Testing Scope

Ten functions were selected for unit testing. The tests cover these source files and functions:

| Source file | Functions tested |
|---|---|
| `src/dates/addDateUtils.js` | `addSeconds()` |
| `src/dates/compareDateUtils.js` | `isBefore()` |
| `src/logic/comparisonUtils.js` | `equal()` |
| `src/strings/caseUtils.js` | `lowercase()` |
| `src/strings/splitUtils.js` | `splitWords()` |
| `src/strings/trimUtils.js` | `removeExtraSpaces()` |
| `src/validation/numberValidationUtils.js` | `isFiniteNumber()`, `inRange()` |
| `src/validation/stringValidationUtils.js` | `isEmptyString()`, `isAlphabetic()` |

The tests use normal inputs, boundary cases and invalid inputs connected to Silka’s requirements. The entire utility library was not tested.

## Prerequisites

- Git
- Node.js 26.13.1
- npm

The project uses:

- **Mocha** to run the tests.
- **Chai** to compare actual and expected results.
- **c8** to generate code coverage reports.

## Installation

Clone this repository and install the dependencies recorded in `package-lock.json`:

```bash
git clone https://github.com/Cathysalo/library-testing.git
cd library-testing
npm ci

## Running the Tests

Run the unit tests:

```bash
npm test
```

Generate the coverage report:

```bash
npm run coverage
```

## GitHub Actions

GitHub Actions runs the workflow when changes are pushed to the `main` branch. The workflow is defined in `.github/workflows/test.yml`. It checks out the repository, sets up Node.js, installs dependencies, runs the tests and coverage command, and uploads the coverage report to Coveralls.

- [GitHub Actions workflow runs](https://github.com/Cathysalo/library-testing/actions)

## Latest Test Results

The latest run, on 7 December 2026, completed with **44 passing tests, 6 pending tests and no failing tests**. The pending tests concern unresolved behaviours and should not be treated as passing. Although GitHub Actions shows a passing status, this means the workflow completed without an executed test failing. The six pending tests were skipped and remain unverified. Four concern `isBefore()`, which Silka uses for its cancellation deadline. Also, `contains()` was not tested, so phrase detection within spoken sentences is not covered. The passing status does not demonstrate that Silka’s full emergency flow is reliable.


## Coverage

The latest Coveralls report showed:

| Measure | Result |
|---|---:|
| Overall coverage | 79.205% |
| Relevant lines covered | 240 of 308 (77.92%) |
| Branches covered | 19 of 19 (100%) |
| Function coverage reported by c8 | 31.25% |

Coverage includes functions in the selected source files that were not directly tested. These percentages do not mean that every function or Silka requirement was tested.

- [Coveralls report](https://coveralls.io/github/Cathysalo/library-testing)

## Reported Issues

The following issues were identified during testing and reported in GitHub:

- [Issue #1: `isAlphabetic()` rejects Finnish letters](https://github.com/Cathysalo/library-testing/issues/1)
- [Issue #2: `splitWords()` returns an empty element for blank input](https://github.com/Cathysalo/library-testing/issues/2)
- [Issue #3: `isBefore()` returns the wrong result](https://github.com/Cathysalo/library-testing/issues/3)

The related tests were marked pending, and the affected behaviours remain unverified.

## Limitations

This project tests only ten selected functions. It does not test the whole utility library or verify the functions as part of the complete Silka application. In particular, `contains()` was not tested, so phrase recognition within spoken sentences remains unverified.

## Maintainer

Catherine Dianne Salo

## Licence

The original JavaScript utility library is licensed under the Apache License 2.0. This refers to the original library; it does not by itself specify the licence for this testing repository.
