GAMES := brain-even brain-calc brain-gcd brain-progression brain-prime

.PHONY: install brain-games $(GAMES) publish lint lint-fix test

install:
	npm ci

brain-games:
	node bin/brain-games.js

$(GAMES):
	node bin/$@.js

publish:
	npm publish --dry-run

lint:
	npx oxlint && npx oxfmt --check

lint-fix:
	npx oxfmt && npx oxlint --fix

test:
	npm test
