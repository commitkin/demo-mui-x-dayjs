# MUI X date picker replay for Day.js maintainers

[Commitkin](https://www.commitkin.com) runs downstream tests against a library change. This independent replay runs one community date picker test against [the Day.js demo](https://github.com/commitkin/demo-dayjs). Neither project sponsors this demonstration.

The adapter and its index come unmodified from [MUI X 9084cd25](https://github.com/mui/mui-x/tree/9084cd25c01b144499d5bae4d1467a56ddc38237/packages/x-date-pickers/src/AdapterDayjs), immediately before the MUI workaround. We backported **only a test** from [MUI X #23302](https://github.com/mui/mui-x/pull/23302), merged October 1, 2026. [Lines 152–159](https://github.com/mui/mui-x/blob/3353a21c1c9ceccd575f1d74ec939a0c1f7ed823/packages/x-date-pickers/src/AdapterDayjs/AdapterDayjs.test.tsx#L152-L159) are copied verbatim with the original enclosing suite names and adapter construction. The test uses August 15 at 12:30 in America/New_York and sets the year to 1960. It expects 31 days. It was added after the Day.js change. This replay says nothing about what ran in the original CI.

## Run

The standalone npm lock replaces the pnpm workspace. It retains Vitest 5.0.0, Vite 8.3.0 and the registry Day.js 1.11.23 from the MUI lock, using the published @mui/x-internals 9.14.0 for the warning import. The manifest also accepts Day.js's exact development version so npm can install the packed source revisions. The alias maps the adapter import to its original index. The setup file enables UTC and timezone and records the loaded module paths and hashes. Unrelated test cases, UI helpers and rendering are omitted.

Run `npm ci` and `npm test -- --run` for the registry dependency. For the replay Commitkin substitutes one offline tarball at the locked location and runs `npm test` with Vitest's run and JSON reporter arguments. The workflow pins Node 26.14.0 on x86-64 Linux. The test process uses TZ=UTC.

The MUI X community picker code and test retain the [MIT notice](LICENSE).
