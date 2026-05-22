function message():void {   //nothing to return
console.log("hello")
}

message()

function call(name:String ,id:number):void{
    console.log(name+" "+"and"+" "+id)

}

call("Anu",36)

function addition(a:number,b:number): number{
    let sum = a+b
    return sum
}

let result = addition(50,100)
console.log(result)

console.log(addition(20,10))

function throwError(message : string):never{
    throw new Error(message)
}

throwError("This is an error message")