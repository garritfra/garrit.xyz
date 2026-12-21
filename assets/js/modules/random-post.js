// The link already points to a post picked at build time, so it works
// without JavaScript. With JavaScript, every click picks a new one.
export default function randomPost() {
	const link = document.querySelector("[data-random-post]");
	if (!link) return;

	const posts = [...document.querySelectorAll(".post-list a")].map((a) => a.href);
	if (posts.length === 0) return;

	const pick = () => {
		link.href = posts[Math.floor(Math.random() * posts.length)];
	};

	pick();
	link.addEventListener("click", pick);
}
