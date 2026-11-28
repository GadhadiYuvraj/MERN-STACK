// const json = `{
// 	"name": "YUGA",
// 	"score": 11.75,
// 	"isAdmin": false,
// 	"license": null,
// 	"shopItems": [
// 		"food",
// 		"cloths",
// 		"sunflower oil"
// 	],
// 	"myObj": {
// 		"name": "YUTA",
// 		"skills": [
// 			"js",
// 			"json",
// 			"py"
// 		],
// 		"address": {
// 			"street": 128,
// 			"city": "delhi",
// 			"pincode": "546852"
// 		}
// 	}
// }`;

// /* Converting Json to Js */

// const user = JSON.parse(json);
// console.log(typeof user);
// console.log(typeof json);

// console.log(user.name);
// console.log(user.myObj.name);

// console.log(json);

// console.log(user.myObj);

// /* Convert  Js Object to JSON */

const todo = {
	title: "learn Python",
	isCompleted: false,
};

const jsonTodo = JSON.stringify(todo);

// console.log(typeof jsonTodo);

// console.log(jsonTodo);

console.log(JSON.stringify(todo, null, 2));
