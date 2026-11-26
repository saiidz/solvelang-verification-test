# solvelang-verification-test

Stranger-proof test repository for the SolveLang Verification
product (Slice 1 acceptance). Deliberately tiny: a protected
arithmetic core (`src/core/**` in `pr-gate.policy.json`), its tests,
and a `test` CI workflow — enough for the verification loop to grade
a real defect PR and a clean PR exactly the way a stranger's repo
would be graded.

## Usage

Run the suite with: npm test
