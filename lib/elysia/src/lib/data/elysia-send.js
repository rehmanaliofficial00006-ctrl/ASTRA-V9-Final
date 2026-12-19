export function attachRich(conn){if(!conn||typeof conn.sendMessage!=="function")return conn;if(!conn.builders)conn.builders={};if(!conn.builders.AIRich){conn.builders.AIRich=class AIRichStub{constructor(client,opts={}){this.client=client||conn;this.opts=opts;this._title="";this._sections=[];}
setTitle(t){this._title=String(t||"");return this;}
addSection(s){this._sections.push(s);return this;}
addText(t){this._sections.push({kind:"text",text:String(t||"")});return this;}
_render(){const parts=[];if(this._title)parts.push(this._title);for(const s of this._sections){if(s&&typeof s==="object"&&s.text)parts.push(String(s.text));else if(typeof s==="string")parts.push(s);}
return parts.filter(Boolean).join("\n\n")||"🎵";}
async send(jid,opts={}){return this.client.sendMessage(jid,{text:this._render()},opts);}
async sendEdit(jid,keyId){try{await this.client.sendMessage(jid,{delete:{remoteJid:jid,fromMe:true,id:keyId}});}catch{}
return this.send(jid,{});}};}
if(typeof conn.sendAIRich!=="function"){conn.sendAIRich=async(jid,builderFn,opts={})=>{const rich=new conn.builders.AIRich(conn,opts);if(typeof builderFn==="function"){try{await builderFn(rich);}catch(e){console.error("[elysia-send] builder error:",e?.message||e);}}
return rich.send(jid,opts);};}
return conn;}
export async function sendAIRich(conn,jid,builderFn,opts={}){attachRich(conn);return conn.sendAIRich(jid,builderFn,opts);}