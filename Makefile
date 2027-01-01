WEB_DIR=frontend
DIST_DIR=$(WEB_DIR)/dist

PNPM=pnpm
TSC=tsc6
MARP=$(PNPM) exec marp
MARP_THEME_SET=--theme-set ./slides/themes/ara-ta3.css
SERVER_ARGS?=--host 0.0.0.0

install:
	$(PNPM) install

install/playwright:
	$(PNPM) -C $(WEB_DIR) exec playwright install

server:
	$(PNPM) -C $(WEB_DIR) exec vike dev $(SERVER_ARGS)

server/build: build
	$(MAKE) server/dist

server/dist:
	$(PNPM) -C $(WEB_DIR) exec serve dist/client -l 3000

build: build/frontend
	$(MAKE) $(DIST_DIR)/client/sitemap.xml
	$(MAKE) $(DIST_DIR)/client/robots.txt
	touch $(DIST_DIR)/client/.nojekyll
	$(MAKE) marp
	$(MAKE) marp/image

build/frontend:
	$(PNPM) -C $(WEB_DIR) exec vike build

deploy:
	$(PNPM) exec gh-pages -d $(DIST_DIR)

articles/fetch:
	node scripts/fetch-articles.mts

compile: compile/frontend compile/scripts

compile/frontend:
	$(PNPM) -C $(WEB_DIR) exec tsc

compile/scripts:
	$(PNPM) exec $(TSC) -p scripts/tsconfig.json

test:
	$(PNPM) -C $(WEB_DIR) exec vitest --run

test/update:
	$(PNPM) -C $(WEB_DIR) exec vitest --run --update

test/watch:
	$(PNPM) -C $(WEB_DIR) exec vitest --watch

test/coverage:
	$(PNPM) -C $(WEB_DIR) exec vitest --run --coverage

test/e2e:
	$(PNPM) -C $(WEB_DIR) exec playwright test

test/e2e/update:
	$(PNPM) -C $(WEB_DIR) exec playwright test --update-snapshots

# Linux baseline をローカル (mac など) から更新するための docker ラッパ。
# frontend/tests/Dockerfile をビルドして、CI (ubuntu-latest) と同じ環境で
# `make test/e2e/update` を走らせる。
E2E_DOCKER_IMAGE=ara-ta3-e2e
test/e2e/update/docker:
	docker build -t $(E2E_DOCKER_IMAGE) $(WEB_DIR)/tests
	docker run --rm --ipc=host \
		-v "$(CURDIR)":/work \
		-e CI=true \
		$(E2E_DOCKER_IMAGE)

test/e2e/ui:
	$(PNPM) -C $(WEB_DIR) exec playwright test --ui

lint/eslint:
	$(PNPM) -C $(WEB_DIR) exec eslint .

lint/prettier:
	$(PNPM) -C $(WEB_DIR) exec prettier --check 'src/**/*.{ts,tsx,json,css}' 'tests/**/*.{ts,json}'

# E2E image の Playwright は frontend/package.json の @playwright/test を単一の情報源とする。
lint/e2e/image:
	@expected="$$(node -p "require('./$(WEB_DIR)/package.json').devDependencies['@playwright/test']")"; \
		actual="$$(sed -n 's|^FROM mcr.microsoft.com/playwright:v\([^-]*\)-.*|\1|p' $(WEB_DIR)/tests/Dockerfile)"; \
		test "$$expected" = "$$actual" \
		|| { echo "$(WEB_DIR)/tests/Dockerfile の playwright image ($$actual) が @playwright/test ($$expected) と一致していません" >&2; exit 1; }

lint: lint/eslint lint/prettier lint/e2e/image

lint/eslint/fix:
	$(PNPM) -C $(WEB_DIR) exec eslint . --fix

lint/prettier/fix:
	$(PNPM) -C $(WEB_DIR) exec prettier --write 'src/**/*.{ts,tsx,json,css}' 'tests/**/*.{ts,json}'

lint/fix: lint/eslint/fix lint/prettier/fix

$(DIST_DIR)/client/sitemap:
	mkdir -p $@

$(DIST_DIR)/client/sitemap.xml: $(DIST_DIR)/client/sitemap
	cp -f ./$(WEB_DIR)/resources/sitemap.xml $@

$(DIST_DIR)/client/robots.txt:
	cp -f ./$(WEB_DIR)/resources/robots.txt $@

$(DIST_DIR)/client/slides:
	mkdir -p $@

$(DIST_DIR)/client/slides/assets:
	mkdir -p $@

$(DIST_DIR)/client/slides/themes:
	mkdir -p $@

GTM_SNIPPET=slides/gtm-snippet.html

marp: $(DIST_DIR)/client/slides $(DIST_DIR)/client/slides/assets $(DIST_DIR)/client/slides/themes
	$(MARP) --input-dir ./slides $(MARP_THEME_SET) --output $(DIST_DIR)/client/slides
	cp -f slides/themes/ara-ta3.css $(DIST_DIR)/client/slides/themes/ara-ta3.css
	cp -f slides/assets/ara_ta3-avatar.jpeg $(DIST_DIR)/client/slides/assets/ara_ta3-avatar.jpeg
	$(MAKE) marp/gtm

marp/gtm: $(GTM_SNIPPET)
	@node scripts/inject-gtm.mts $(GTM_SNIPPET) $(DIST_DIR)/client/slides

marp/image: slides/assets
	$(MARP) --input-dir ./slides $(MARP_THEME_SET) --output $(DIST_DIR)/client/slides/assets --image png --allow-local-files

marp/watch: slides
	$(MARP) --input-dir ./slides $(MARP_THEME_SET) --output $(DIST_DIR)/client/slides --watch

marp/server: slides
	$(MARP) --input-dir ./slides $(MARP_THEME_SET) --server
