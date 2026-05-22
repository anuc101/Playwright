let num = [1,2,3,4,5] //array literal form
console.log(num)

let num1=Array(1,2,3,4,5,6) //using array constructor
console.log(num1)

let num2 = new Array(2,4,6,8) //using new Keyword
console.log(num2)

let num3 = Array(3)
num3[0]=5
num3[1]=10
num3[2]=15
num3[3]=20
console.log(num3)

num3.push(10)
console.log(num3)

let flowers=["rose","lotus","lilly"]
console.log(flowers)

//filter function
let number = [1,3,5,7,9,11]
let filternumber = number.filter(n=> n>3)
console.log(filternumber)

//ascending and descending 
//helps in arranging elements of an Array in a specific order either ascending/descending
let numberarray = [4,8,6,9,3,4,7]
numberarray.sort((a,b)=> a-b) //if result is negative a comes before b,if positive b comes before a ,if gets 0 ,order stay in the same position
console.log(numberarray)

let numberarray2=[5,8,9,2,6]
numberarray2.sort((a,b)=> b-a)
console.log(numberarray2)

let stringarray=["black","red","orange"]
stringarray.sort()
console.log(stringarray)

//reverse string
stringarray.sort().reverse()
console.log(stringarray)