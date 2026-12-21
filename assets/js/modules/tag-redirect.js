// The previous site filtered posts with /posts?tags=<tag>. Forward these
// links to the matching tag page. The tag is looked up in a list of known
// tags, and the URL is built from a fixed prefix, so this can only ever
// navigate to a tag page.
export default function tagRedirect() {
	const index = document.getElementById("tag-index");
	if (!index) return;

	const query = new URLSearchParams(window.location.search).get("tags");
	if (!query) return;

	const tags = JSON.parse(index.textContent);
	const tag = tags.find(({ name }) => name.toLowerCase() === query.toLowerCase());
	if (tag) window.location.replace(`/tags/${encodeURIComponent(tag.slug)}`);
}
