const assert = require('assert');
const fs = require('fs');
const pkg = require('./package.json');

assert.strictEqual(pkg.main, pkg.style);
assert(pkg.files.includes(pkg.style), 'The stylesheet must be listed in package files');

const css = fs.readFileSync(pkg.style, 'utf8');
const banner = `/*! ${pkg.name} v${pkg.version} |`;
assert(css.startsWith(banner), `Expected the stylesheet to start with ${banner}`);
