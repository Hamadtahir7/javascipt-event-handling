function evenoddcheck(check){
    if(check%2==0){
        return "even";
    }
    else{
        return "odd";
    }
}
var check=evenoddcheck(5);
console.log(check);

function table(n){
    for(var i=1;i<=10;i++){
        console.log(n," X ", i," =", i*n);
    }
}
table(2);
var array=[12,34,56,8,90];
function largest(arr){
    var a=arr[0];
    for(var i=0;i<=4; i++){
        if(a<arr[i]){
            a=arr[i];
        }
    }
    return a;
}

function sumofarray(arr){
    sum=0;
    for(var i=0;i<=4;i++){
        sum+=arr[i];
    }
    return sum;
}
var largest=largest(array);
console.log(largest);
console.log("Sum of array is: ",sumofarray(array));


function leapyear(year){
    if(year%4==0){
        return "year is leap";
    }
    else{
        return "year is not leap";
    }
}
var year=leapyear(2021);
console.log(year);
function sumofN(n){
    sum=0;
    for(var i=1;i<=n;i++){
        sum+=i;
    }
    return sum;
}
console.log(sumofN(7));
