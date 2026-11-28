/** Display-only punctuation normalization; source data remains verbatim for parity audits. */
export function displayCopy(value:string){return value.replace(/[—–]/g,' - ').replace(/\s+([,.!?;:])/g,'$1').replace(/([.!?])  +/g,'$1 ')}
