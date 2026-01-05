function add(a,b)
{
    console.log(a+b)
    return function sub(c,d)
    {
        console.log(c-d)
        return function mul(e,f)
        {
            console.log(e*f)
            return function div(g,h)
            {
                console.log(g/h)
                
            } 
        }       
    }         
}
add(1,5)(1,5)(2,9)(50,4)