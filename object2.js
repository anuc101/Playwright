let employee1 = {
    firstname : "Anu",
    lastname : "cs",
    id : 25,
    fullname:function(){    //fullname:()=>{}
        return this.firstname+" "+this.lastname
    }

}
console.log(employee1.firstname)
console.log(employee1.lastname)
console.log(employee1.fullname()) //dot notation
//bracket notation 
console.log(employee1["firstname"])
//adding new property
employee1.gender="female",
console.log(employee1.gender)

//deleting a property
delete employee1.gender
console.log(employee1.gender)

//using for in loop
for(const key in employee1){
    if(typeof employee1[key]==="function"){
        console.log("welcome")
    }
}