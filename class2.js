class Person{
    age = 10
    get location(){
        return "area"
    }
    constructor(firstname, lastname){
        this.firstname=firstname
        this.lastname=lastname
    }

    fullname(){
        console.log(this.firstname+" "+this.lastname)
    }
    

}

const person1 = new Person("Anu",10)
person1.fullname()
console.log(person1.age)
console.log(person1.location)