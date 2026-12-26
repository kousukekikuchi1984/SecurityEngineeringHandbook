#!/usr/bin/env bash
set -eu
env -u NODE_TEST_CONTEXT node --experimental-strip-types --test access.test.ts
