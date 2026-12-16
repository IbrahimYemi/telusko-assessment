#!/usr/bin/env sh
set -eu
cd "$(dirname "$0")/.."
sh scripts/build.sh
javac --release 17 -cp out -d out $(find test -name '*.java')
java -cp out assessment.domain.InventoryTest
java -cp out assessment.cli.CliTest
