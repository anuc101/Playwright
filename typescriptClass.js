"use strict";
class Typescript {
    version; // global variable
    constructor(version) {
        this.version = version;
    }
    displayInfo() {
        console.log(this.version);
    }
}
const info = new Typescript("6.0.3");
info.displayInfo();
// non parameterised constructor and return type method , return name
