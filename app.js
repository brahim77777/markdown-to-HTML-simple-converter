const a = "# hello my friend";
const b = "# # hello my friend";
const c = "### hello my friend, ### a;lksjdf ";


const heading = (string)=>{
	let tag = "";
	const pattern = /^\s+|^#+\s/g
	pattern.exec(string)	
	let endpattern = pattern.lastIndex-2

	string = "<h"+endpattern+">"+string.substring(endpattern+1) + "</h"+endpattern+">";
	return string
	
}

console.log(heading(a))
console.log(heading(b))
console.log(heading(c))










