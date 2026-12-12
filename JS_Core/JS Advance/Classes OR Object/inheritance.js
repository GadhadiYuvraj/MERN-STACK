/*
class Parent {
	hello() {
		console.log("hello");
	}
}

class Child extends Parent {}

let myObj = new Child();
*/
/*
class Person {
	constructor() {
		this.species = "homo sapiens";
	}

	eat() {
		console.log("eat");
	}

	sleep() {
		console.log("sleep");
	}

	work() {
		console.log("do nothing");
	}
}

class Engineer extends Person {
	work() {
		console.log("solve problems, build something");
	}
}

class Doctor extends Person {
	work() {
		console.log("Treate patients");
	}
}

let yugaObj = new Engineer();

console.log(yugaObj);

*/

/* SUPER KEYWORD */

class Person {
	constructor(name) {
		this.species = "homo sapiens";
		this.name = name;
	}

	eat() {
		console.log("eat");
	}

	sleep() {
		console.log("sleep");
	}

	work() {
		console.log("do nothing");
	}
}

// class Engineer extends Person {
// 	constructor(branch) {
// 		console.log("Enter Child Constructor");
// 		super();
// 		this.branch = branch;
// 		console.log("Exit Child Constructor");
// 	}

// 	work() {
// 		console.log("solve problems, build something");
// 	}
// }

class Engineer extends Person {
	constructor(name) {
		super(name);
	}
	work() {
        super.eat();
		console.log("solve problems, build something");
	}
}

let engObj = new Engineer("YUGA");

console.log(engObj);
