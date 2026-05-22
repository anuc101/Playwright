class Typescript{
    version : string  // global variable

    constructor(version:string){
        this.version = version
    }


    displayInfo():void{
        console.log(this.version)  
    }
}

const info= new Typescript("6.0.3")
info.displayInfo()

// non parameterised constructor and return type method , return name
