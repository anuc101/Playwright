class Typescriptclass2{
    value : string


    constructor(){
        this.value = "Anu"
    }

    getValue():string{
        return (this.value)
    }
}

const details = new Typescriptclass2()
console.log(details.getValue())