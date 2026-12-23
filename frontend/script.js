"use strict";
const byId = id => document.getElementById(id);
const value = id => byId(id).value;
const setText = (id, text) => { if (byId(id)) byId(id).textContent = text; };
const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR'}).format(Number(n));
async function api(path, method='GET', body=null) {
 const options={method,credentials:'same-origin',headers:{'Content-Type':'application/json'}};
 if(body!==null) options.body=JSON.stringify(body);
 const response=await fetch('/api'+path,options);
 const data=await response.json().catch(()=>({error:'Server unavailable'}));
 if(!response.ok){if(response.status===401&&byId('customerName')) location.replace('index.html'); throw new Error(data.error||'Request failed');}
 return data;
}
function showMessage(text,ok=false){const el=byId('message');if(el){el.textContent=text;el.className=ok?'success-text':'error-text';}}
function bindForm(id,handler){const form=byId(id);if(!form)return;form.addEventListener('submit',async e=>{e.preventDefault();const btn=form.querySelector('button[type="submit"]');if(btn.disabled)return;btn.disabled=true;showMessage('');try{await handler(form);}catch(err){showMessage(err.message);byId('message')?.scrollIntoView({block:'nearest'});}finally{btn.disabled=false;}});}
bindForm('loginForm',async()=>{await api('/login','POST',{email:value('email'),password:value('password')});location.replace('dashboard.html');});
bindForm('registerForm',async form=>{const r=await api('/register','POST',{full_name:value('full_name'),email:value('email'),password:value('password'),phone_number:byId('phone_number')?.value||''});form.reset();showMessage('Account created successfully. Account number: '+r.account_number+'. You can now sign in.',true);});
byId('togglePassword')?.addEventListener('click',()=>{const p=byId('password');const visible=p.type==='password';p.type=visible?'text':'password';setText('togglePassword',visible?'Hide password':'Show password');byId('togglePassword').setAttribute('aria-pressed',String(visible));});
async function loadDashboard(){const {user,card}=await api('/dashboard');setText('customerName',user.full_name);setText('balance',money(user.balance));setText('accountNumber',user.account_number);setText('customerEmail',user.email);if(card){setText('cardNumber',card.card_number);setText('cardHolder',card.card_holder);setText('expiryDate',card.expiry_date);setText('cardStatus',card.card_status);}}
let records=[];
const credit=t=>['DEPOSIT','TRANSFER_RECEIVED','LOAN_DISBURSEMENT'].includes(t);
function renderTransactions(){const tbody=byId('transactionBody');tbody.replaceChildren();const filter=value('transactionFilter');const rows=records.filter(t=>filter==='ALL'||(filter==='CREDIT'?credit(t.transaction_type):!credit(t.transaction_type)));if(!rows.length){const c=tbody.insertRow().insertCell();c.colSpan=6;c.textContent='No matching transactions.';return;}for(const t of rows){const row=tbody.insertRow();const incoming=credit(t.transaction_type);[t.created_at.replace('T',' '),t.transaction_id,t.transaction_type.replaceAll('_',' '),(incoming?'+':'−')+money(t.amount),money(t.balance_after),t.status].forEach((v,i)=>{const c=row.insertCell();c.textContent=v;if(i===3)c.className=incoming?'success-text':'error-text';if(i===5)c.className=t.status==='SUCCESS'?'success-text':'error-text';});}}
async function loadTransactions(){records=(await api('/transactions')).transactions;renderTransactions();}
byId('transactionFilter')?.addEventListener('change',renderTransactions);
function renderList(id,items,format){const el=byId(id);el.replaceChildren();if(!items.length){el.textContent='No records yet.';return;}for(const item of items){const p=document.createElement('p');p.className='service-record';p.textContent=format(item);el.append(p);}}
async function loadLoans(){const {loans}=await api('/loans');renderList('loanList',loans,l=>`${l.loan_type} | ${l.status} | Principal ${money(l.principal)} | Outstanding ${money(l.outstanding)} | ${l.tenure_months} months`);const select=byId('loanId');select.replaceChildren(new Option('Select an active loan',''));for(const l of loans.filter(l=>l.status==='ACTIVE'))select.add(new Option(`${l.loan_type} #${l.id} — ${money(l.outstanding)}`,l.id));}
async function loadPolicies(){const {policies}=await api('/insurance');renderList('policyList',policies,p=>`${p.insurance_type} | ${p.status} | Demo coverage ${money(p.coverage_amount)} | Premium ${money(p.premium)} | ${p.policy_number}`);}
async function loadProfile(){const p=await api('/profile');byId('profileEmail').value=p.email;byId('profilePhone').value=p.phone_number||'';}
async function refresh(){await Promise.all([loadDashboard(),loadTransactions(),loadLoans(),loadPolicies()]);}
function receipt(r,amount){setText('receiptAmount',`Amount: ${money(amount)} | Balance: ${money(r.balance)}`);setText('receiptId','Transaction ID: '+r.transaction_id);setText('receiptEmail',r.email_status==='SENT'?'Receipt accepted by the email server. Check your inbox.':r.email_status==='PENDING'?'Email receipt not sent: notifications are disabled.':'Email receipt could not be sent or confirmed. Your transaction is successful.');const d=byId('receiptDialog');if(d&&!d.open)d.showModal();}
async function complete(path,body,form,amount=body.amount){const r=await api(path,'POST',body);form.reset();showMessage(r.message+' — '+r.transaction_id,true);receipt(r,amount);try{await refresh();}catch{showMessage('Transaction completed. Refresh the page to update your account details.',true);}}
bindForm('depositForm',f=>complete('/deposit',{amount:value('depositAmount')},f));
bindForm('withdrawForm',f=>complete('/withdraw',{amount:value('withdrawAmount')},f));
bindForm('transferForm',f=>complete('/transfer',{account_number:value('recipientAccount'),amount:value('transferAmount')},f));
bindForm('loanForm',async f=>{const r=await api('/loans','POST',{loan_type:value('loanType'),amount:value('loanAmount'),tenure_months:Number(value('loanTenure'))});f.reset();showMessage(r.message+' — pending demo approval.',true);await loadLoans();});
bindForm('repayForm',f=>complete('/loans/repay',{loan_id:Number(value('loanId')),amount:value('repayAmount')},f));
bindForm('licForm',f=>complete('/lic/pay',{policy_number:value('licPolicy'),amount:value('licAmount')},f));
bindForm('insuranceForm',f=>{const plan=value('insuranceType');return complete('/insurance',{insurance_type:plan},f,{Life:500,Health:300,Vehicle:250,Account:100}[plan]);});
bindForm('profileForm',async()=>{const r=await api('/profile','PUT',{email:value('profileEmail'),phone_number:value('profilePhone'),password:value('profilePassword')});byId('profilePassword').value='';showMessage(r.message,true);await Promise.all([loadDashboard(),loadProfile()]);});
byId('logoutBtn')?.addEventListener('click',async()=>{try{await api('/logout','POST');location.replace('index.html');}catch(e){showMessage(e.message);}});
if(byId('customerName')) Promise.all([refresh(),loadProfile()]).catch(e=>showMessage(e.message));
