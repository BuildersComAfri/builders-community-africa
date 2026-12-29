const form=document.getElementById('signup');
const result=document.getElementById('draft');
const message=document.getElementById('registrationText');
const emailLink=document.getElementById('sendRegistration');
const copy=document.getElementById('copyRegistration');
form.addEventListener('input',()=>{result.hidden=true;message.value='';emailLink.removeAttribute('href');copy.textContent='Copy details'});
form.addEventListener('submit',event=>{
 event.preventDefault();
 const fields=new FormData(form);
 const body=['Hello BCA,','Please register my interest in Python for Business Automation on 15 May 2027 in Abuja.','',...Array.from(fields,([k,v])=>k+': '+v.trim()),'','I understand that funding and venue confirmation are pending and this is not a confirmed seat.'].join('\r\n');
 message.value=body;
 emailLink.href='mailto:builderscommunityafrica@gmail.com?subject=Abuja%20Python%20workshop%20registration&body='+encodeURIComponent(body);
 result.hidden=false;
 result.querySelector('h3').focus();
});
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);copy.textContent='Copied'}catch{message.select();copy.textContent='Select Copy on your device'}});
form.hidden=false;
