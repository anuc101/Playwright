function testfunction(a,b)
{
    return a+b
}

let sum = testfunction(20,10)
console.log(sum) //console.log(testfunction(2,3))

function product(c,d)
{
    console.log(c*d)
}
product(2,sum)

function calculator()
{
    l=20
    b= 5
    area = l*b
    return area
}
console.log(calculator())
