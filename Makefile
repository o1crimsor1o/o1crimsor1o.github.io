.PHONY: dev build

dev:
	python3 -m http.server --bind 127.0.0.1 --directory site 8000

build:
	mkdir -p dist
	cp -R site/. dist/
