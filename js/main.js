(function(){
var d=[{v:45,c:"Baseline model, biased toward the majority class."},{v:78,c:"After SMOTE and decision-threshold tuning."}];
var b=[document.getElementById("b0"),document.getElementById("b1")];
function set(i){b.forEach(function(x,j){x.setAttribute("aria-pressed",j===i)});
document.getElementById("val").textContent=d[i].v+"%";
document.getElementById("fill").style.width=d[i].v+"%";
document.getElementById("cap").textContent=d[i].c}
b[0].onclick=function(){set(0)};b[1].onclick=function(){set(1)};
})();
