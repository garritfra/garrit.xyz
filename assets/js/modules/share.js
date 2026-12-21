// Uses the native share dialog where available, and copies the link to the
// clipboard otherwise. The button is hidden until JavaScript runs.
export default function share() {
	const button = document.querySelector("[data-share]");
	if (!button) return;

	const data = {
		title: button.dataset.title,
		text: `${button.dataset.title}\n`,
		url: button.dataset.url || window.location.href,
	};

	const canShare = typeof navigator.share === "function";
	if (!canShare && !navigator.clipboard) return;

	button.hidden = false;
	button.addEventListener("click", async () => {
		try {
			if (canShare) {
				await navigator.share(data);
			} else {
				await navigator.clipboard.writeText(data.url);
				const label = button.textContent;
				button.textContent = "✅ Link copied";
				setTimeout(() => (button.textContent = label), 2000);
			}
		} catch (error) {
			if (error.name !== "AbortError") console.error(error);
		}
	});
}
