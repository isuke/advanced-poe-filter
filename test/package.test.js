import test from "ava"
import { createRequire } from "node:module"

// These tests load the built package through its "exports", so run `mise run build` first.
const require = createRequire(import.meta.url)

const assertApi = (t, pkg) => {
  t.is(typeof pkg.compile, "function")
  t.is(typeof pkg.getObject, "function")
  t.is(typeof pkg.version, "string")
  const result = pkg.compile('Show "Test"\n    Class "Maps"\n')
  t.true(result["No Name"].includes('Class = "Maps"'))
}

test("package : can be imported from ESM", async (t) => {
  assertApi(t, await import("advanced-poe-filter"))
})

test("package : can be required from CommonJS", (t) => {
  assertApi(t, require("advanced-poe-filter"))
})
