// Bind this script to your Google Sheet. Set WEBHOOK_SECRET in Script Properties.
function doPost(e) {
 const respond = ok => ContentService.createTextOutput(JSON.stringify({ok:ok})).setMimeType(ContentService.MimeType.JSON);
 try {
 const d=JSON.parse(e.postData.contents);
 const props=PropertiesService.getScriptProperties();
 const secret=props.getProperty('WEBHOOK_SECRET');
 if(!secret||d.secret!==secret)return respond(false);
 const lock=LockService.getScriptLock();lock.waitLock(10000);
 try {
 const book=SpreadsheetApp.openById(props.getProperty('SPREADSHEET_ID') || '1_qQotE696EKzu3Vp5-F03I3B2EAjROtmBmcUtA1BCMk');
 const sheet=book.getSheetByName('Enquiries')||book.insertSheet('Enquiries');
 if(sheet.getLastRow()===0)sheet.appendRow(['Timestamp','Name','Email','Company','Service','Budget','Timeline','Project details']);
 const safe=v=>{const s=String(v||'');return /^[=+\-@\t\r\n]/.test(s)?"'"+s:s;};
 sheet.appendRow([new Date(),...['name','email','company','service','budget','timeline','details'].map(k=>safe(d[k]))]);
 SpreadsheetApp.flush();
 return respond(true);
 }finally{lock.releaseLock();}
 }catch(err){return respond(false);}
}