// Keep sub-bot and synthetic messages on the same permission and command path.
export async function handler(sock, message) {
  if (typeof globalThis.__hmHandleUpsert !== 'function') throw new Error('Abdul MD router is not running')
  return globalThis.__hmHandleUpsert(sock, { type: 'notify', messages: [message] })
}
