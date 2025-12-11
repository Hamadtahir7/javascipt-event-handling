var arry=["ather","haroon","hamad"];

function print_array(arr){
    for(var i=0;i<arr.length;i++){
        console.log(arr[i]);
    }
}

function call_back(func){
    var product=["shampoo","facewash","soap","hair contioner"];
    return func(product);
}
print_array(arry);

call_back(print_array);

call_back(function (pro){
    for(var i=0;i<pro.length;i++){
        console.log(pro[i]);
    }
})

var btn=document.getElementById("btn");
var h1=document.getElementById("content");
var div=document.getElementById("div1");
btn.addEventListener("click",function(){
    console.log("iam clicked");
    h1.innerHTML="helllo guys!!!";
    
})
btn.removeEventListener("click",function(){
        console.log("iamclicked!!!")
    })

div.addEventListener("click",function(){
    div.style.backgroundColor=`green`
})

var input=document.getElementById("event");
input.addEventListener("keydown",function(){
    h1.innerHTML="user is typing";
})

