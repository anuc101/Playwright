class Student{
    constructor(name,id){
        this.name=name
        this.id=id
    }

    details(){
        console.log("name is"+this.name+" "+"id is "+this.id)
    }
}
const student1 = new Student("anu",20)
student1.details()

const student2 = new Student("anju",12)
student2.details()