import * as params from "@params";

// Part of the Capture the Flag challenge (see /ctf): a hint for curious
// visitors who open the console, and a request to a server that hides a flag.
export default function ctf() {
	console.log("================================================");
	console.log("Hi there! You seem to be interested in websites.");
	console.log("        Why not check out my challenge?");
	console.log("            https://garrit.xyz/ctf");
	console.log("================================================");

	if (params.ctfEndpoint) {
		fetch(params.ctfEndpoint).catch(console.log);
	}
}
