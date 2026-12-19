'use strict'
module.exports = {
  name: 'plugins',
  command: ['plugins'],
  category: 'info',
  desc: 'Loaded plugins and example commands',
  async run({ plugins = [], reply, prefix = '.' }) {
    const list = [...new Set(plugins)]
    const sample = list.slice(0, 10).map((p) => prefix + [].concat(p.command)[0])
    return reply(['✦  *Abdul MD*   /   ' + list.length + ' plugins', '', ...sample].join('\n'))
  },
}
