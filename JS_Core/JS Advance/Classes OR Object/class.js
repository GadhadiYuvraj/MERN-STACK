// class ToyotaCar {
// 	start() {
// 		console.log("start");
// 	}

// 	stop() {
// 		console.log("stop");
// 	}

// 	setBrand(brand) {
// 		this.brand = brand;
// 	}
// }

// let fortuner = new ToyotaCar();
// fortuner.setBrand("fortuner");
// let lexus = new ToyotaCar();

/* CONSTRUCTOR */

/* constructor() method is : automatically invoked by "new" 
and initializes object .

and constructor is a reserved keyword in JS
*/

class ToyotaCar {
	constructor(brand) {
		console.log("creating new object");
		this.brand = brand;
	}
	start() {
		console.log("start");
	}

	stop() {
		console.log("stop");
	}
}

let fortuner = new ToyotaCar("fortuner");
let lexus = new ToyotaCar();
