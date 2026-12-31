.PHONY: install brain-games brain-even brain-calc brain-gcd publish lint lint-fix test

install:
	npm ci

brain-games brain-even brain-calc brain-gcd:
	node bin/$@.js

publish:
	npm publish --dry-run

lint:
	npx oxlint && npx oxfmt --check

lint-fix:
	npx oxfmt && npx oxlint --fix

test:
	npm test
