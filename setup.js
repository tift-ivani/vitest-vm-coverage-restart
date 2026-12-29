import { writeSync } from 'node:fs'
import { Session } from 'node:inspector/promises'

// `node:inspector` and `process` are shared by all vm contexts of a worker, so patch once per worker.
// The first file's start happens before this file runs and is not logged.
if (!process.__patched) {
  process.__patched = true
  const post = Session.prototype.post
  Session.prototype.post = function (method, ...args) {
    if (method === 'Profiler.startPreciseCoverage') writeSync(1, `${method} called again\n`)
    return post.call(this, method, ...args)
  }
}
