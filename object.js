const student =
{
    name : "Anu",
    rollNo : 10,
    details:function() //=>
    {
        console.log("hello")
    }
}
console.log(student.name+" "+student.rollNo)
student.details()

const addition={
    num:(a,b)=>{
        console.log(a+b)
    }
}
addition.num(2,3)

const employee={
    sample:"hello",
    Test1(){
        console.log("call"+" "+this.sample)
    }
}
employee.Test1()

//console.log("call"+" "+this.sample) , cannot call this after object creation
// we can only refer objectname.property name