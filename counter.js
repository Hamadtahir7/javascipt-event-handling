var h1=document.getElementById("counter");
var plus=document.getElementById("increment");
var minus=document.getElementById("decrement");
var reset=document.getElementById("reset");
var counter=0

function increase(){
    h1.innerHTML=counter++;
}
function decrease(func){
    if(counter!=0){
    h1.innerHTML=counter--;
    }
    
}
function resit(){
    counter=0
    h1.innerHTML=counter;
}

plus.addEventListener("click",increase);
minus.addEventListener("click",decrease);
reset.addEventListener("click",resit)