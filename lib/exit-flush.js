'use strict'

// Each local store needs a synchronous flush before Node exits. Share one
// listener and keep flushing other stores even if one write fails.
const writers = new Set()
process.once('exit', () => {
  for (const flush of writers) {
    try { flush() } catch (error) { console.error('[store] Exit flush failed:', error.message) }
  }
})
module.exports = flush => writers.add(flush)
