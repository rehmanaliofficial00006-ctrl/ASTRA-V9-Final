import _elysiaConfig from'../../../config.js'
import{ElysiaEngine}from'./elysia-engine.js'
import{ElysiaRpgKernel}from'./rpg-kernel.js'
import{ElysiaGuildKernel}from'./social-kernel.js'
import{ElysiaMediaKernel}from'./media-scraper.js'
export const ElysiaRuntime=Object.assign({config:_elysiaConfig},ElysiaEngine,ElysiaRpgKernel,ElysiaGuildKernel,ElysiaMediaKernel)
export const bridge=ElysiaRuntime
export{_elysiaConfig,ElysiaEngine,ElysiaRpgKernel,ElysiaGuildKernel,ElysiaMediaKernel}
export default ElysiaRuntime