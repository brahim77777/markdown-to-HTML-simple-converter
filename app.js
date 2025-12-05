const a = "# hello my friend";
const aa = "#hello my friend";
const b = "# # hello my friend";
const c = "### hello my friend, ### a;lksjdf ";
const d = "###### hello my friend";

const heading = (string)=>{
	const pattern = /^\s+|^#+\s/g
	if(pattern.exec(string)	==  null)
		return string

	let headingNumber = pattern.lastIndex-1
	

	string = "<h"+headingNumber+">"+string.substring(headingNumber) + "</h"+headingNumber+">";
	return string
	
}

console.log(heading(a))
console.log(heading(aa))
console.log(heading(b))
console.log(heading(c))
console.log(heading(d))










