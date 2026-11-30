import {button} from '../../components/index.mjs';
const query=new URLSearchParams(location.search);
const {design,mode}=DesignSelection.resolve(designCatalog,query.get('design'),query.get('mode'));
document.documentElement.dataset.design=design.id;document.documentElement.dataset.theme=mode;
const appearances=['strong','regular','light','outlined','outlined-gradient','borderless','borderless-gradient'];
document.querySelector('#buttons').innerHTML=appearances.map(appearance=>button({appearance,label:'Save changes'})).join('');
document.querySelector('#custom').innerHTML=button({appearance:'regular',label:'Apply settings'});
if(query.get('conflict')==='true'){
 const sheet=document.createElement('link');sheet.rel='stylesheet';sheet.href='consumer-conflict.css';document.head.append(sheet);
 await new Promise((resolve,reject)=>{sheet.onload=resolve;sheet.onerror=reject;});
}
document.documentElement.dataset.ready='true';
