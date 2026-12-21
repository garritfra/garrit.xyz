import * as params from "@params";

const isTyping = (target) =>
	target instanceof HTMLElement &&
	(target.isContentEditable ||
		["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

// Opens the source of the current page on GitHub, either by pressing "." or
// by appending "/edit" to the URL (handled on the 404 page).
export default function editShortcuts() {
	const editUrl = document.body.dataset.editUrl;

	if (editUrl) {
		document.addEventListener("keydown", (event) => {
			if (
				event.key !== "." ||
				event.ctrlKey ||
				event.metaKey ||
				event.altKey ||
				isTyping(event.target)
			) {
				return;
			}
			window.location.href = editUrl;
		});
	}

	const { pathname } = window.location;
	if (document.body.dataset.notFound !== undefined && /\/edit\/?$/.test(pathname)) {
		const path = pathname.replace(/\/edit\/?$/, "").replace(/\.html$/, "");
		const file = path === "" ? "_index" : path.replace(/^\//, "");
		window.location.replace(`${params.editBaseUrl}${file}.md`);
	}
}
