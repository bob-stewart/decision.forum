// Copyright (c) 2026 Exochain Foundation. All rights reserved.
// Proprietary and confidential. See LICENSE.
// SPDX-License-Identifier: LicenseRef-Exochain-Proprietary

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";

const rootFile = (path) => new URL(`../${path}`, import.meta.url);
const [license, packageJson, packageLock, readme] = await Promise.all([
  readFile(rootFile("LICENSE"), "utf8"),
  readFile(rootFile("package.json"), "utf8").then(JSON.parse),
  readFile(rootFile("package-lock.json"), "utf8").then(JSON.parse),
  readFile(rootFile("README.md"), "utf8"),
]);

assert.match(license, /^Decision Forum - Proprietary and Confidential$/m);
assert.match(license, /the "bob-stewart\/decision\.forum" repository/);
assert.match(license, /is NOT licensed under the Apache License, Version 2\.0/);
assert.match(license, /No license, express or implied, is granted/);
assert.match(license, /legal@exochain\.org/);
assert.doesNotMatch(license, /ten percent \(10%\)/i);
assert.equal(packageJson.private, true);
assert.equal(packageJson.license, "UNLICENSED");
assert.equal(packageLock.packages[""].license, "UNLICENSED");
assert.match(readme, /^## License$/m);
assert.match(readme, /proprietary and confidential/i);
assert.match(readme, /\[LICENSE\]\(LICENSE\)/);

const sourcePaths = execFileSync(
  "git",
  [
    "ls-files",
    "app/*.ts",
    "app/*.tsx",
    "app/**/*.ts",
    "app/**/*.tsx",
    "components/*.ts",
    "components/*.tsx",
    "next.config.ts",
    "postcss.config.mjs",
    "scripts/*.mjs",
  ],
  { encoding: "utf8" },
)
  .trim()
  .split("\n")
  .filter(Boolean);

for (const path of sourcePaths) {
  const source = await readFile(rootFile(path), "utf8");
  assert.match(
    source,
    /^\/\/ Copyright \(c\) 2026 Exochain Foundation\. All rights reserved\.\n\/\/ Proprietary and confidential\. See LICENSE\.\n\/\/ SPDX-License-Identifier: LicenseRef-Exochain-Proprietary\n/,
    `${path} must carry the Decision Forum proprietary source header`,
  );
}

console.log(`license guard passed for ${sourcePaths.length} source files`);
