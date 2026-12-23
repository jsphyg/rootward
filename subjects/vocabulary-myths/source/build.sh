#!/bin/sh
# Rebuild every page into ../site. Needs Node 18 or later and nothing else.
set -e
cd "$(dirname "$0")"
node build.mjs
node lines.mjs
node review.mjs
