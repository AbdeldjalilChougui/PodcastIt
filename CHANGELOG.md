# Changelog

## 1.0.1 - 2026-12-25

- Text in angle brackets that is not HTML, such as `List<String>` or `a < 5`, is no longer removed from the source.
- Numeric and accented HTML entities (`&#8217;`, `&eacute;`) are decoded instead of being read aloud.
- Long turns are no longer split inside numbers and names such as `3.5`, `example.com` or `.NET`.
- When one AI call fails for good, the remaining ones are not started.

## 1.0.0 - 2026-11-24

- First release.
