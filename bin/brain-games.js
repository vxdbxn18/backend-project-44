#!/usr/bin/env node

import greet from "../src/cli.js";
import withInput from "../src/input.js";

await withInput(greet);
