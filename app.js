const ui=document.getElementById('ui');const out=document.getElementById('out');let A=false,B=false;
ui.innerHTML='<button id="a">Toggle A</button><button id="b">Toggle B</button>';
function paint(){const and=A&&B,or=A||B,xor=Boolean(A^B),notA=!A;out.textContent=`A=${A} B=${B}\nAND=${and}\nOR=${or}\nXOR=${xor}\nNOT A=${notA}`;}
ui.onclick=e=>{if(e.target.id==='a')A=!A;if(e.target.id==='b')B=!B;paint();};paint();
