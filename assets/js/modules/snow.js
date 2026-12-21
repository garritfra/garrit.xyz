const FLAKE_COUNT = 100;

const isWinter = () => new Date().getMonth() === 11;

const random = (min, max) => min + Math.random() * (max - min);

// Lets it snow in December on pages that opt in with `data-snow`, unless the
// visitor prefers reduced motion.
export default function snow() {
	if (document.body.dataset.snow === undefined || !isWinter()) return;

	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	if (reducedMotion.matches) return;

	const canvas = document.createElement("canvas");
	canvas.className = "snow";
	canvas.setAttribute("aria-hidden", "true");
	document.body.prepend(canvas);

	const context = canvas.getContext("2d");
	let width = 0;
	let height = 0;

	const resize = () => {
		const ratio = window.devicePixelRatio || 1;
		width = window.innerWidth;
		height = window.innerHeight;
		canvas.width = width * ratio;
		canvas.height = height * ratio;
		context.setTransform(ratio, 0, 0, ratio, 0, 0);
	};

	const createFlake = (y = random(0, height)) => ({
		x: random(0, width),
		y,
		radius: random(1, 4),
		speed: random(1, 3),
		wind: random(-0.5, 2),
		phase: random(0, Math.PI * 2),
	});

	resize();
	const flakes = Array.from({ length: FLAKE_COUNT }, () => createFlake());

	let frame;
	let last = performance.now();

	const draw = (now) => {
		// Normalize to 60 fps so the speed is the same on every display.
		const delta = Math.min((now - last) / (1000 / 60), 3);
		last = now;

		context.clearRect(0, 0, width, height);
		context.fillStyle = "#dee4fd";
		context.beginPath();

		for (const flake of flakes) {
			flake.phase += 0.01 * delta;
			flake.y += flake.speed * delta;
			flake.x += (flake.wind + Math.sin(flake.phase)) * 0.5 * delta;

			if (flake.y > height + flake.radius) {
				Object.assign(flake, createFlake(-flake.radius));
			}
			if (flake.x > width + flake.radius) flake.x = -flake.radius;
			if (flake.x < -flake.radius) flake.x = width + flake.radius;

			context.moveTo(flake.x + flake.radius, flake.y);
			context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
		}

		context.fill();
		frame = requestAnimationFrame(draw);
	};

	const stop = () => {
		cancelAnimationFrame(frame);
		canvas.remove();
	};

	window.addEventListener("resize", resize);
	reducedMotion.addEventListener("change", (event) => event.matches && stop());
	frame = requestAnimationFrame(draw);
}
