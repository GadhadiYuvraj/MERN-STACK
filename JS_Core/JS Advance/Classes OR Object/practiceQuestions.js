/* You are creating a website for your college. Create a class User with 2 properties, 
name and email. It also has a method called viewData() that allows user to view websites data */

let data = "secret Information";

class User {
	constructor(name, email) {
		this.name = name;
		this.email = email;
	}

	viewData() {
		console.log("data = ", data);
	}
}

class Admin extends User {
	constructor(name, email) {
		super(name, email);
	}
	editData() {
		data = "Some New Values";
	}
}

let student1 = new User("Tithi", "tithi@email.com");

let student2 = new User("Ritika", "ritika@email.com");
let admin1 = new Admin("admin", "admin@mail.com");
