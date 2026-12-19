export function now(){return Date.now();}
export function formatTime(ts=Date.now()){return new Date(ts).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"});}
export function formatDate(ts=Date.now()){return new Date(ts).toLocaleDateString("id-ID",{day:"2-digit",month:"2-digit",year:"numeric"});}
export function formatDateTime(ts=Date.now()){return`${formatDate(ts)} ${formatTime(ts)}`;}
export function formatFull(ts=Date.now()){return new Date(ts).toLocaleString("id-ID",{weekday:"long",day:"2-digit",month:"long",year:"numeric",hour:"2-digit",minute:"2-digit"});}
export function getHour(ts=Date.now()){return new Date(ts).getHours();}
export function getMinute(ts=Date.now()){return new Date(ts).getMinutes();}
export function getCurrentTimeString(){return formatTime();}
export function fromTimestamp(ts){return new Date(ts);}
export function getLocalDateObject(){return new Date();}
export const TIMEZONE="Asia/Jakarta";