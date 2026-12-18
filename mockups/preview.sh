#!/bin/sh
set -eu
npm run build
mkdir -p dist/studies
cp mockups/*.html mockups/*.css mockups/*.js dist/studies/
cp -R mockups/acme mockups/fonts dist/studies/
cp node_modules/@fontsource/geist-sans/files/geist-sans-latin-400-normal.woff2 dist/studies/regular.woff2
cp node_modules/@fontsource/geist-sans/files/geist-sans-latin-500-normal.woff2 dist/studies/medium.woff2
exec python3 -m http.server 48617 --bind 127.0.0.1 --directory dist
