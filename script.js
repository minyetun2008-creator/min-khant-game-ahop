let selected="";

function toggle(el){
el.nextElementSibling.style.display=
el.nextElementSibling.style.display==="block"?"none":"block";
}

function filter(type){
document.querySelectorAll(".folder").forEach(f=>{
f.style.display=f.classList.contains(type)?"block":"none";
});
}

function showAll(){
document.querySelectorAll(".folder").forEach(f=>{
f.style.display="block";
});
}

function buy(item){
selected=item;
document.getElementById("form").style.display="block";
document.getElementById("overlay").style.display="block";
document.getElementById("selected").innerText="Selected: "+item;
}

function closeForm(){
document.getElementById("form").style.display="none";
document.getElementById("overlay").style.display="none";
}

/* TELEGRAM PRO ORDER */
function confirmOrder(){

document.getElementById("clickSound").play();
document.getElementById("loading").style.display="block";

let g=document.getElementById("gameid").value;
let s=document.getElementById("serverid").value;
let w=document.getElementById("wave").value;
let r=document.getElementById("receipt").value;

let msg=
`💎✨━━━━━━━━━━━━━━━✨💎
      MIN KHANT GAME SHOP
💎✨━━━━━━━━━━━━━━━✨💎

🛒 Item : ${selected}

🎮 Game ID : ${g}
🪩 Server : ${s}

💳 Wave : 09421625172
📲 Sender : ${w}
🧾 Receipt : ${r}

━━━━━━━━━━━━━━━
⏳ PENDING ORDER
💎 THANK YOU 💎`;

let url="https://t.me/minkhant2815?text="+encodeURIComponent(msg);

setTimeout(()=>{
document.getElementById("loading").style.display="none";
document.getElementById("success").style.display="block";

window.open(url,"_blank");

setTimeout(()=>{
document.getElementById("success").style.display="none";
},2000);

},1200);

}