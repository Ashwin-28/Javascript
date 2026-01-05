let a=0;
function sam()
{
    console.log(a++);
    return function(c,d)
    {
        return c-d;
    }
}
console.log(sam);
let val=sam();
console.log(val);
console.log(val(10,5));


let samy=()=>"hello";
console.log(samy());


(function fun()
{
    let a=10;
    console.log(a);
})();

