#!/bin/sh
# Bump the ?v= cache-busting version on every local asset in index.html.
# Run it after editing css/ or js/ so browsers (and GitHub Pages) fetch the new files.
cur=$(grep -oE 'style\.css\?v=[0-9]+' index.html | grep -oE '[0-9]+$')
next=$((cur + 1))
sed -i '' -E "s/\?v=${cur}\"/?v=${next}\"/g" index.html
echo "assets now at v=${next}"
