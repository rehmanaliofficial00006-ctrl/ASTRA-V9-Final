import*as baileys from"@whiskeysockets/baileys";let Reader=null;const status=[];async function findReader(){try{const{createRequire}=await import("node:module");const base=import.meta.resolve("@whiskeysockets/baileys");const req=createRequire(base);const m=req("protobufjs/minimal");if(m?.Reader){status.push("reader:via-baileys");return m.Reader;}}catch(e){status.push("via-baileys-gagal:"+String(e?.message||e).slice(0,60));}
try{const m=await import("protobufjs/minimal.js");const R=m.Reader||m.default?.Reader;if(R){status.push("reader:import");return R;}}catch(e){status.push("import-gagal:"+String(e?.message||e).slice(0,60));}
return null;}
Reader=await findReader();const proto=baileys.proto||baileys.WAProto||baileys.default?.proto;if(!proto)status.push("proto-tidak-ditemukan");function scanUnknownField(buf,start,end,targetFieldNum,RC=Reader){if(!RC||!buf||end<=start)return null;try{const r=new RC(buf);r.pos=start;while(r.pos<end){const tag=r.uint32();const fieldNo=tag>>>3;const wireType=tag&7;if(fieldNo===targetFieldNum&&wireType===2){const len=r.uint32();const sliceStart=r.pos;const sliceEnd=r.pos+len;if(sliceEnd<=end){return buf.subarray(sliceStart,sliceEnd);}
return null;}
r.skipType(wireType);}}catch{}
return null;}
export function patchAudioStickerProto(p=proto){const M=p?.Message;if(!M||M.__audioStickerDecodePatchedV5)return;if(M.StickerMessage){if(!M.__audioStickerPatchedV3){const prevStickerEncode=M.StickerMessage.encode;M.StickerMessage.encode=function(message,writer){const audio=message?.audioMessage;if(audio&&Object.prototype.hasOwnProperty.call(message,"audioMessage")){delete message.audioMessage;}
const w=prevStickerEncode.call(this,message,writer);if(audio&&M.AudioMessage){message.audioMessage=audio;M.AudioMessage.encode(audio,w.uint32(210).fork()).ldelim();}
return w;};if(typeof M.StickerMessage.fromObject==="function"){const prevStickerFromObj=M.StickerMessage.fromObject;M.StickerMessage.fromObject=function(object){const msg=prevStickerFromObj.call(this,object);if(object?.audioMessage){msg.audioMessage=M.AudioMessage?.fromObject
?M.AudioMessage.fromObject(object.audioMessage)
:object.audioMessage;}
return msg;};}}
if(typeof M.StickerMessage.decode==="function"&&M.AudioMessage?.decode){const prevStickerDecode=M.StickerMessage.decode;M.StickerMessage.decode=function(reader,length){const r=reader&&typeof reader.uint32==="function"
?reader
:Reader
?Reader.create(reader)
:null;if(!r)return prevStickerDecode.call(this,reader,length);const startPos=r.pos;const msg=prevStickerDecode.call(this,r,length);const endPos=r.pos;if(!msg.audioMessage&&r.buf){const audioBytes=scanUnknownField(r.buf,startPos,endPos,26,r.constructor);if(audioBytes&&audioBytes.length){try{msg.audioMessage=M.AudioMessage.decode(audioBytes);}catch{}}}
return msg;};}}
if(!M.__audioStickerPatchedV3){const prevMsgEncode=M.encode;M.encode=function(message,writer){const asm=message?.audioStickerMessage;if(asm){if(Object.prototype.hasOwnProperty.call(message,"stickerMessage")){delete message.stickerMessage;}
if(Object.prototype.hasOwnProperty.call(message,"audioStickerMessage")){delete message.audioStickerMessage;}}
const w=prevMsgEncode.call(this,message,writer);if(asm&&M.FutureProofMessage){message.audioStickerMessage=asm;M.FutureProofMessage.encode(asm,w.uint32(1074).fork()).ldelim();}
return w;};if(typeof M.fromObject==="function"){const prevMsgFromObj=M.fromObject;M.fromObject=function(object){const msg=prevMsgFromObj.call(this,object);if(object?.audioStickerMessage){const inner=object.audioStickerMessage.message||object.audioStickerMessage;if(inner?.stickerMessage&&object.audioStickerMessage.message?.stickerMessage?.audioMessage){inner.stickerMessage.audioMessage=object.audioStickerMessage.message.stickerMessage.audioMessage;}
msg.audioStickerMessage={message:inner};delete msg.stickerMessage;if(inner){Object.setPrototypeOf(msg,inner);}}
return msg;};}}
if(typeof M.decode==="function"&&M.FutureProofMessage?.decode){const prevMsgDecode=M.decode;M.decode=function(reader,length){const r=reader&&typeof reader.uint32==="function"
?reader
:Reader
?Reader.create(reader)
:null;if(!r)return prevMsgDecode.call(this,reader,length);const startPos=r.pos;const msg=prevMsgDecode.call(this,r,length);const endPos=r.pos;if(!msg.audioStickerMessage&&r.buf){const asmBytes=scanUnknownField(r.buf,startPos,endPos,134,r.constructor);if(asmBytes&&asmBytes.length){try{const fp=M.FutureProofMessage.decode(asmBytes);msg.audioStickerMessage=fp;if(!msg.stickerMessage&&fp?.message?.stickerMessage){msg.stickerMessage=fp.message.stickerMessage;}}catch{}}}
return msg;};}
M.__audioStickerPatchedV3=true;M.__audioStickerDecodePatchedV4=true;M.__audioStickerDecodePatchedV5=true;status.push("patched");}
export function ensureAudioStickerProtoPatched(){patchAudioStickerProto(proto);if(baileys?.default?.proto)patchAudioStickerProto(baileys.default.proto);}
ensureAudioStickerProtoPatched();globalThis.__audioStickerProtoStatus=()=>status.join(" | ");