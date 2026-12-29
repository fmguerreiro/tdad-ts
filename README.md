# tdad-ts

`tdad-ts` ranks the tests most likely to catch a regression after a TypeScript change. You or your coding agent can run those first instead of guessing from filenames or running the full suite after every edit.

For example, change `math.ts` and the report tests could break. Reports use the calculator, which depends on `math.ts`. Try it from this repo with Bun and Node.js 20+:

```bash
bun install --frozen-lockfile
node dist/cli.js impacted test/fixtures/basic src/math.ts
```

```text
src/math.ts -> src/math.spec.ts [Direct:0.96:high]
src/math.ts -> src/__tests__/report.ts [Transitive:0.66:medium]
src/math.ts -> src/calculator.test.ts [Transitive:0.66:medium]
```

## Use it on your project

Pass `impacted` the project root and one or more changed paths relative to it. Run the suggested tests with your usual test runner.

```bash
node dist/cli.js impacted ../my-app src/math.ts src/report.ts
```

For repeated lookups, give your agent a plain-text map it can search without a server or database:

```bash
node dist/cli.js index ../my-app --out test_map.txt
grep '^src/math\.ts ->' test_map.txt
```

Both commands [rank matches](src/impact.ts) and return up to 50 tests per source file by default. Use `--max-tests` to change the limit.

For dependencies that imports miss, both commands accept:

- `--coverage coverage.json` for a [map of tests to files they covered](test/fixtures/coverage/coverage.json). Convert your runner’s output to project-relative paths with forward slashes.
- `--registries config.json` for [Next.js routes and registry lookups](test/fixtures/registry/tdad-registries.json), such as selecting an email template by name.

This prototype implements [Test-Driven Agentic Development](https://arxiv.org/abs/2603.17973) by Alonso, Yovine and Braberman.
