var root = this;

// Where SintaChat Plus is bought (the Plus panel inside the live app)
var PLUS_URL = "https://sintachat.com/";

// Turn on mouse-over so the button's Over state and hand cursor work
stage.enableMouseOver(20);

// Frame 1 runs again every time the 120-frame loop restarts,
// so set up the button only once.
if (!root.initDone) {
	root.initDone = true;

	// Hide the info panel when the banner first loads
	root.infoPanel.visible = false;

	root.getSintaBtn.addEventListener("click", function () {
		// 1) Show the "Opening SintaChat Plus" panel with its pop-in animation
		root.infoPanel.visible = true;
		root.infoPanel.gotoAndPlay(0);

		// 2) Redirect to the live SintaChat site in a new tab
		window.open(PLUS_URL, "_blank");

		// 3) Hide the panel again after 4 seconds
		clearTimeout(root.hideTimer);
		root.hideTimer = setTimeout(function () {
			root.infoPanel.visible = false;
		}, 4000);
	});
}
