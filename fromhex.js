#!/usr/bin/env node\nconsole.log(Buffer.from(process.argv.slice(2).join(""),"hex").toString());
