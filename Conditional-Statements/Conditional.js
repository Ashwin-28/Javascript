let a=10;
for (let i = 0; i < 10; i++,a++) 
{
    if(a%2==0)
        console.log(a);
    else if(a==15)
        break;
    else
        continue;
}


while(a<20)
{
    console.log(a);
    a++;
}