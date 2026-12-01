# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Please see [the README](./README.md) for details of added rules.

## 6.2.2

- `no-todo-without-ticket`
  - couldn't be disabled because it triggers itself, because the regex sees 'todo'. Added a check to not trigger the rule if there's an eslint directive.

- `cypress-no-force`
  - crashed when parser services were unavailable because it dereferenced parserServices.program unconditionally.
  - falsely reported calls that explicitly set `force: false`.
  - missed quoted object keys like 'force' because it only handled identifier keys.

- `filename`
  - crashed on non-literal templateUrl values because it assumed node.value.value was always a string.
  - crashed on non-literal `styleUrl` values for the same reason.
  - crashed when styleUrls entries were dynamic/non-literal.

- `ngx-component-display`
  - crashed on non-call decorators because it assumed decorator.expression.callee.name always existed.
  - crashed when the tracked property had no initializer (readonly `cdsDisplay;`).
  - crashed on bare `@HostBinding` (non-call decorator form).
  - crashed when `HostBinding(...)` argument was not a string literal.

- `ngxs-selector-array-length`
  - crashed on non-call @selector decorators.
  - crashed when @selector was called with a non-array argument.

- `prefer-readonly-decorators`
  - crashed on non-call decorators because it assumed expression.callee.name.

- `until-destroy`
  - crashed on default imports because it assumed every specifier had imported.name.
  - crashed on namespace imports for the same reason.

- `no-spreading-accumulators`
  - auto-fixed one-parameter reducers incorrectly due to a bad guard (arrowFn.params <= 1).
  - produced invalid fixes for identifier keys (static became acc[static] instead of property-safe output).

- `filename-match-export`
  - produced false positives for destructured exports by recording empty/undefined export names.

- `independent-folders`
  - missed forbidden imports targeting a feature folder root (../feature-b) because it only checked path.parse(...).dir.

- Fix the Angular app preset's component selector configuration for Angular ESLint 20.6 and later, supporting kebab-case elements and camelCase attributes
- Allow `ngx-component-display` to accept any `cds-display-*` class in the component's `host` metadata, such as `host: { class: 'cds-display-block' }`

## 7.0.0

- [BREAKING] Update ESLint v9 to v10
- Replace the ESLint v9-only RxJS plugins with `eslint-plugin-rxjs-x` and `eslint-plugin-rxjs-angular-x`
- Remove unused React plugin peer dependencies

## 6.2.3

- Widen the `angular-eslint` peer dependency range to allow Angular ESLint v21

## 6.2.2 — unpublished

- Withdrawn from npm; republished as 6.2.3.

## 6.2.1

- Update `rxjs-angular/prefer-takeuntil` rule to support Angular's `takeUntilDestroyed` function

## 6.2.0

- Enable new Angular rules un the criteo-setup-angular-app config:
  - @angular-eslint/prefer-standalone
  - @angular-eslint/template/prefer-control-flow
  - @angular-eslint/template/prefer-self-closing-tags

## 6.1.0

- Replace @rxlint/eslint-plugin by eslint-plugin-rxjs-updated
- Replace @rxlint/eslint-plugin-angular by eslint-plugin-rxjs-angular-updated

## 6.0.0

- Update eslint v8 to v9
- Update typescript v4 to v5
- Update eslint-plugin-cypress v2/3 to eslint-plugin-cypress v4
- Replace @angular-eslint/\* by angular-eslint
- Replace @typescript-eslint/\* by typescript-eslint
- Replace eslint-plugin-eslint-comments by @eslint-community/eslint-plugin-eslint-comments
- Replace eslint-plugin-rxjs by @rxlint/eslint-plugin
- Replace eslint-plugin-rxjs-angular by @rxlint/eslint-plugin-angular
- Remove eslint-plugin-deprecation (replaced by @typescript-eslint/no-deprecated)
- Remove everything about React (TODO)
- Use ES modules instead of CommonJS

## 5.4.0

- no-indexed-access-on-enums - fix missing import that caused eslint to crash when using this rule
- Mark Angular and Typescript peerDependencies as optional
- Switch from eslint-plugin-node to eslint-plugin-n
  - eslint-plugin-node is no no longer maintained, eslint-plugin-n is a fork
- no-spreading-accumulators - pass error message in to remove eslint-plugin/prefer-message-ids lint error

## [5.3.1]

- Use `eslint-plugin-cypress` version below 4, as versions from 4.0.0 onward require ESLint v9, which is not yet supported by `eslint-plugin-criteo`.

## [5.3.0]

- Disable the rule `no-call-expression` from `@angular-eslint/eslint-plugin-template` to allow using [signals](https://angular.dev/guide/signals)

## [5.2.1]

- Fix the rule `filename-match-export`: some export statements were (wrongly) ignored. Closes #31.

## [5.2.0]

- Reorganize the README file to list rules in alphabetical order
- Revise the documentation for the `no-ngxs-select-decorator` rule
- Include documentation links in error messages

## [5.1.3]

- Mention that `isNil` is also available in `criteo-angular-sdk` (private package)

## [5.1.2]

- Fix the removal of deprecated configurations

## [5.1.1]

### Changed

- Removal of the rules `deny-constructor-di` and `import-inject-object` from `@rdlabo/eslint-plugin-rules` because the auto-fix has too many issues:
  - It applies on irrelevant places cf <https://github.com/rdlabo-team/eslint-plugin-rules/issues/1#issuecomment-1980955010>
  - It gets lost with access modifiers cf <https://github.com/rdlabo-team/eslint-plugin-rules/issues/4>
  - It generates broken code cf <https://github.com/rdlabo-team/eslint-plugin-rules/issues/5>
- Removal of deprecated configurations

## [5.1.0]

### Added

- Enforce the usage of the `inject()` function for Dependency Injection in Angular with the rules `deny-constructor-di` and `import-inject-object` from `@rdlabo/eslint-plugin-rules`.
- Enable the rule `no-empty-function` from `@typescript-eslint`
- Forbid importing `HttpInterceptor` from `@angular/common/http` since functional HTTP interceptors should be preferred instead thanks to the rule `no-restricted-imports` from Typescript
- Enable the rule `deprecation` from `eslint-plugin-deprecation`
- Adapt the rules `filename` and `ngx-no-styles-in-component` to support the `styleUrl` property for Angular components

## [5.0.0]

### Changed

- [BREAKING] Angular 17 compatibility

## [4.13.0]

### Changed

- Rule `no-indexed-access-on-enums` disabled due to the bug <https://github.com/criteo/eslint-plugin-criteo/issues/30>
- Rule `ngx-component-display` now ignores components matching `^.*(?:Dialog|Modal)Component$` (previously, only `^.*DialogComponent$` were ignored)

## [4.12.0]

### Added

- New rule `no-indexed-access-on-enums`

## [4.11.1]

### Changed

- Fix rule `no-spreading-accumulators` with multiple spreads

## [4.11.0]

### Added

- New rule `no-spreading-accumulators`

## [4.10.0]

### Changed

- Define minimal Angular version (compatible with v13+)

## [4.9.0]

### Changed

- Removed Angular-specific rules from `recommended` to make it generic; `recommended-react` now extends `recommended`

### Added

- `recommended-angular` extends `recommended` and adds Angular-specific rules; this is then extended by `recommended-angular-app` and `recommended-angular-lib`
- New rule `ngx-no-styles-in-component`

### Deprecated

- `recommended-app`: prefer `recommended-angular-app`
- `recommended-lib`: prefer `recommended-angular-lib`
- `recommended-template`: prefer `recommended-angular-template`

## [4.8.0]

### Added

- `criteo/independent-folders`

## [4.7.0]

### Added

- Recommended rules from `eslint-plugin-eslint-comments`
- `eslint-comments/require-description`
- Override of `eslint-comments/disable-enable-pair` to allow whole-file disables

## [4.6.0]

### Added

- `criteo/no-null-undefined-comparison`

## [4.5.0]

### Changed

- `criteo/filename` now also checks the component folder name

## [4.4.0]

### Added

- `criteo/no-ngxs-select-decorator`
- `criteo/prefer-readonly-decorators`

## [4.3.0]

### Added

- `criteo/filename`
- `criteo/filename-match-export`

## [4.2.0]

### Added

- `criteo/until-destroy`
- React Lib rules

### Changed

- Fix typo in `react-hooks` plugin

## [4.1.0]

### Added

- Provide React rules

## [4.0.0]

### Changed

- [BREAKING] Upgrade Angular plugins to version 13 for compatibility with Angular 13
- [BREAKING] Move dependent plugins to peerDependencies so that they appear in the root node_modules (<https://github.com/criteo/eslint-plugin-criteo/issues/15>)
- [BREAKING] Update `engines` field in package.json to only allow npm versions >= 7

## [3.2.1]

### Changed

- Update `engines` field in package.json to allow node versions > 10

## [3.2.0]

### Added

- `cypress-no-force`

### Changed

- Add FIXMEs to `no-todo-without-jira-ticket`

## [3.1.0] - 2022-07-01

### Added

- `no-todo-without-jira-ticket`

## [3.0.0] - 2022-06-01

### Changed

- Upgrade @angular-eslint packages to v12.7.0

## [2.4.3] - 2022-03-28

### Changed

- Update project description in package.json

## [2.4.2] - 2022-03-28

### Added

- Define repository and bug tracking URL in package.json

### Changed

- Update README
- Update license in package.json

## [2.4.1] - 2022-03-18

### Changed

- Disable `rxjs/finnish` on functions and methods

## [2.4.0] - 2022-03-11

### Added

- `@angular-eslint`: recommended rules and various other rules from this plugin
- `@angular-eslint/template`: `no-call-expression` and various accessibility rules
- `cypress`: recommended rules and `no-force`

### Changed

- Update README

## [2.3.0] - 2022-03-11

### Added

- `rxjs` plugin: recommended rules and `finnish`
- Enforce use of `untilDestroyed` when subscribing

## [2.2.0] - 2022-03-10

### Added

- `recommended-template` config
- `@angular-eslint/template`: recommended rules and `use-track-by-function`

## [2.1.0] - 2022-03-10

### Added

- `no-only-tests` rule

## [2.0.0] - 2022-03-10

### Added

- Recommended rules from `eslint` and `typescript-eslint`

### Changed

- Upgrade `@typescript-eslint/parser` to v5.11.0

## [1.0.0] - 2022-03-04

Initial version

### Added

- `recommended-app` and `recommended-lib` templates
- Rules `ngx-component-display` and `ngxs-selector-array-length`
- Rule `rxjs/no-unsafe-takeuntil`
- Rules `simple-import-sort/exports` and `simple-import-sort/imports`
