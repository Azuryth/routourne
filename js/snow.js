document.addEventListener('DOMContentLoaded', function () {
	const SNOWFLAKE_COUNT = 120; // Total number of snowflakes
	const MIN_SIZE = 2; // Minimum snowflake size (in pixels)
	const MAX_SIZE = 10; // Maximum snowflake size (in pixels)
	const MIN_DURATION = 9; // Minimum time to fall (in seconds) - faster fall
	const MAX_DURATION = MIN_DURATION*2; // Maximum time to fall (in seconds) - slower fall
	const SIDE_DRIFT_FACTOR = 0.6; // Controls the maximum side-to-side drift (higher is more drift)

	let date = new Date();
    let day = date.getDate();
    let month = date.getMonth() + 1;
		
	const snowContainer = document.querySelector("#snow");
	const flakes = [];
	
	/**
	 * Creates and initializes a single snowflake element.
	 * @returns {HTMLElement} The created snowflake element.
	 */
	function createSnowflake() {
		const size = Math.random() * (MAX_SIZE - MIN_SIZE) + MIN_SIZE;
		const duration = Math.random() * (MAX_DURATION - MIN_DURATION) + MIN_DURATION;
		const startX = Math.random() * 100; // Starting X position as percentage
		const blur = (MAX_SIZE - size) /3;
	
		const flake = document.createElement("div");
		flake.classList.add("snowflake");
	
		// Calculate a negative delay up to the full duration.
		// This starts the CSS animation part-way through its cycle,
		// distributing flakes vertically from the very beginning.
		const randomDelay = Math.random() * duration * -1;
	
		// Set initial size, position, and animation duration
		flake.style.width = `${size}px`;
		flake.style.height = `${size}px`;
		flake.style.left = `${startX}vw`;
		flake.style.animationDuration = `${duration}s`;
		flake.style.animationDelay = `${randomDelay}s`; // FIX APPLIED HERE
		flake.style.filter = `blur(${blur}px)`;
	
		// Store properties for the JS-controlled side drift
		flake.size = size;
		flake.driftAmplitude = (size / MAX_SIZE) * SIDE_DRIFT_FACTOR; // Larger flakes drift more
		flake.driftOffset = Math.random() * 2 * Math.PI; // Random starting point in the sine wave
		flake.startX = startX;
	
		snowContainer.appendChild(flake);
		return flake;
	}
	
	/**
	 * Updates the side-to-side drift (X position) of all snowflakes.
	 * The drift is based on a sine wave for smooth, natural movement.
	 */
	function updateSnowfall() {
		const time = Date.now() / 1000; // Current time in seconds
	
		flakes.forEach((flake) => {
			// Calculate the new horizontal position using a sine wave
			const drift = Math.sin(time + flake.driftOffset) * (flake.driftAmplitude * 5);
	
			// Apply the drift relative to the starting position
			flake.style.left = `${flake.startX + drift}vw`;
		});
	
		// Request the next frame for smooth animation
		requestAnimationFrame(updateSnowfall);
	}
	
	// 1. Generate all the snowflakes
	if (month === 12 || (month === 1 && day < 7)) {
		for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
			flakes.push(createSnowflake());
		}
  }

	// 2. Start the animation loop for the side drift
	updateSnowfall();
});
	
	
