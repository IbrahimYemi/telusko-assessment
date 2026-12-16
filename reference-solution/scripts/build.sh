#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/.."
mkdir -p out
javac --release 17 -d out $(find src -name '*.java')
