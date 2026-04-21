# Cursor agent prompt: Publish `@stephenrice1/shared-types` from `campfire-shared` (GitHub Packages)

**How to use:** Copy everything below the horizontal rule into a new chat in the **`campfire-shared`** repository (Cursor agent), or attach this file with `@docs/cursor-agent-prompt-campfire-shared-publish-github-packages.md` from **campfire-admin** after copying the file into that repo.

**Goal:** Make `@stephenrice1/shared-types` installable from **GitHub Packages** (`npm.pkg.github.com`) so **campfire-admin** and **campfire** (mobile) can depend on a **semver version** instead of `file:../campfire-shared`. This work is **owned by the `campfire-shared` repo**: publish happens here; consumer repos only bump dependencies after a version exists on the registry.

---

## Context (read first)

- **Consumer today:** `campfire-admin` / mobile may still use `"@campfire/shared-types": "file:../campfire-shared"` (or equivalent) until migrated.
- **After you finish:** maintainers rename imports/dependencies to **`@stephenrice1/shared-types`**, set **`"@stephenrice1/shared-types": "^<your-published-version>"`**, add `.npmrc` with **`@stephenrice1:registry=https://npm.pkg.github.com`** (no tokens in repo), run **`npm install`**, and set **`NODE_AUTH_TOKEN` / `NPM_TOKEN`** on Vercel if installs require auth.

## Critical scope rule (GitHub Packages)

The npm **scope** in the package name (the `@Something` prefix) must match the **GitHub user or organization** that owns the repository where the package is published.

- If this repo is under user **`stephenrice1`**, the package should be **`@stephenrice1/shared-types`** **unless** the GitHub org is actually `@campfire` and you have rights to publish under that scope.
- If the repo is under org **`campfire-org`**, use **`@campfire-org/shared-types`**, etc.

**If the published name cannot be `@stephenrice1/shared-types`:** stop and align with the team: consumers may still import **`@campfire/shared-types`** locally. Either (a) keep the npm package name **`@stephenrice1/shared-types`** only if GitHub ownership matches that scope, or (b) rename the npm package **and** plan a coordinated rename of imports in admin + mobile.

**Chosen setup:** publish as **`@stephenrice1/shared-types`** from **`github.com/stephenrice1/campfire-shared`** and migrate **campfire-admin** + **campfire** imports and dependencies accordingly.

## Tasks (implement in `campfire-shared`)

### 1. Repository metadata

- Open **`package.json`**.
- Set **`repository`** (and **`bugs`** / **`homepage`** if missing) to the **real** GitHub URL of this repo (not a placeholder). This helps `npm publish` and GitHub linking.

### 2. Publishing eligibility in `package.json`

- Ensure **`"private": false`** (or remove `"private": true` / set to `false`) so `npm publish` is allowed.
- Add:

  ```json
  "publishConfig": {
    "registry": "https://npm.pkg.github.com"
  }
  ```

- Confirm the **`name`** field is exactly what consumers expect (e.g. **`@stephenrice1/shared-types`**), matching the scope rule above.

### 3. License (team decision)

- **`"UNLICENSED"`** is common for internal packages but is awkward for a **public** GitHub Package. If the package will be **public**, prefer a standard license (**MIT**, etc.) after product/legal comfort, or document why it stays `UNLICENSED`.

### 4. Version

- Bump **`version`** to a sensible initial publish (e.g. **`1.0.0`** or next patch). Every future publish needs a **new** version (npm will reject republishing the same version).

### 5. Build and publish scripts

- Ensure **`npm run build`** (or the package’s build pipeline) produces everything needed for consumers (`types`, `dist`, or `exports` field as already used).
- If there is **`prepublishOnly`**, it should run a clean build; do not skip unless you verify the published tarball is complete.

### 6. Authenticate locally (human or CI — never commit secrets)

Publishing requires a GitHub token with **`write:packages`** (classic PAT) or equivalent for fine-grained PATs.

- **Do not** commit `//npm.pkg.github.com/:_authToken=...` into the repo.
- Use **user-level `~/.npmrc`**, or env **`NPM_TOKEN`** / **`NODE_AUTH_TOKEN`** with a one-line publish command, or **GitHub Actions** with `permissions: packages: write` and `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}` (or a repository secret).

Minimal **local** `.npmrc` next to publish (gitignored) pattern:

```ini
@stephenrice1:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NPM_TOKEN}
```

Then run (from repo root, after `npm ci` / `npm install` as appropriate):

```bash
npm run build
npm publish
```

If `npm publish` asks for OTP and you use 2FA on npm, use an automation token or publish via GitHub Actions.

### 7. Verify on GitHub

- Repo → **Packages**: confirm **`@stephenrice1/shared-types`** (or chosen name) appears.
- Set package visibility to **Public** if the team agreed public installs (matches current admin plan).

### 8. Optional: GitHub Actions workflow (recommended for repeatability)

- Add a workflow that runs on **`release`** tags or **`workflow_dispatch`**, runs `npm ci`, `npm run build`, `npm publish`, with `permissions: contents: read, packages: write`.
- Do not print tokens or full `npm config` in logs.

## Handoff message (post-publish — for campfire-admin / mobile maintainers)

After a successful publish, reply with:

1. **Exact published package name** (e.g. `@stephenrice1/shared-types`).
2. **Exact version** on the registry (e.g. `1.0.0`).
3. Any **scope/name caveat** if the published name differs from what consumers assumed (for example migrating off **`@campfire/shared-types`**).

Consumers will then:

- Replace **`"@campfire/shared-types": "file:../campfire-shared"`** (or equivalent) with **`"@stephenrice1/shared-types": "^<version>"`** (or pinned), update **imports** to **`@stephenrice1/shared-types`**, and align **`.npmrc`** scope to **`@stephenrice1`**.
- Run `npm install`, commit lockfile.
- On **Vercel**, set **`NODE_AUTH_TOKEN`** with a PAT that has **`read:packages`** if installs require auth.

## Reference (campfire-admin)

- Full checklist: **`campfire-admin`** repo → `docs/safeguardinglab-vercel-deploy-plan.md` → section **Publish `@stephenrice1/shared-types` to GitHub Packages**.

## Constraints

- Do **not** commit PATs, `.npmrc` lines with raw tokens, or **`npm pack`** output containing secrets.
- Do **not** change **campfire-admin** or **mobile** in this task unless this workspace is a monorepo that contains them (normally they are separate repos).

---

**Success criteria:** `npm view @stephenrice1/shared-types versions` (or `npm view <exact-name> version`) resolves from `npm.pkg.github.com`, and a clean machine can `npm install @stephenrice1/shared-types@<version>` with only registry + read auth configured.
