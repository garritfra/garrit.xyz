// The previous site filtered posts with /posts?tags=<tag>. Forward these
// links to the matching tag page.
export default function tagRedirect() {
	const index = document.getElementById("tag-index");
	if (!index) return;

	const tag = new URLSearchParams(window.location.search).get("tags");
	if (!tag) return;

	const urls = JSON.parse(index.textContent);
	const url = urls[tag.toLowerCase()];
	if (url) window.location.replace(url);
}
