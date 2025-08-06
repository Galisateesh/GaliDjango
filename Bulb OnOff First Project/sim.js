let k=document.getElementById("maine");
function onon(){
    let g=document.getElementById("fimag");
    if(g.src.match("off.png"))
    {
        g.src="on.png";
        k.style.color="red";
    }
}
function offoff(){
    let g=document.getElementById("fimag");
    if(g.src.match("on.png"))
    {
        g.src="off.png";
        k.style.color="black";
    }
}
