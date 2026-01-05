function operation(x,y,op){ //higherorder because it acceots as a parameter
    console.log(typeof op);
    return op(x,y);
}

function add(x,y) //call back function-> which is passed as a arg
{
    return x+y;
}
function sub(x,y){
    return x-y;
}
function div(x,y){
    return x/y;
}
function mul(x,y)
{
    return x*y;
}
console.log(operation(2,3,add));
console.log(operation(5,1,sub));
console.log(operation(10,2,div));
console.log(operation(2,4,mul));