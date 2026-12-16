(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.PSBANNERpsdAsset2 = function() {
	this.initialize(img.PSBANNERpsdAsset2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,280,33);


(lib.PSBANNERpsdAsset3 = function() {
	this.initialize(img.PSBANNERpsdAsset3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,596,227);


(lib.PSBANNERpsdAsset4 = function() {
	this.initialize(img.PSBANNERpsdAsset4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,190,250);


(lib.PSBANNERpsdAsset5 = function() {
	this.initialize(img.PSBANNERpsdAsset5);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,800,300);


(lib.PSBANNERpsdAsset6 = function() {
	this.initialize(img.PSBANNERpsdAsset6);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,800,300);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Title = function(mode,startPosition,loop,reversed) {
	this.initialize(mode,startPosition,loop,{});

	this.instance = new lib.PSBANNERpsdAsset3();
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Title, new cjs.Rectangle(0,0,596,227), null);


(lib.Tagline = function(mode,startPosition,loop,reversed) {
	this.initialize(mode,startPosition,loop,{});

	this.instance = new lib.PSBANNERpsdAsset2();
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Tagline, new cjs.Rectangle(0,0,280,33), null);


(lib.Character = function(mode,startPosition,loop,reversed) {
	this.initialize(mode,startPosition,loop,{});

	this.instance = new lib.PSBANNERpsdAsset4();
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Character, new cjs.Rectangle(0,0,190,250), null);


(lib.Lines = function(mode,startPosition,loop,reversed) {
	this.initialize(mode,startPosition,loop,{});

	this.instance = new lib.PSBANNERpsdAsset5();
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.Lines, new cjs.Rectangle(0,0,800,300), null);


// GetSintaButton: Button symbol (Up, Over, Down, Hit)
(lib.GetSintaButton = function(mode,startPosition,loop,reversed) {
	this.initialize(mode,startPosition,loop,{});

	this.label = new cjs.Text("GET SINTA+", "bold 16px 'Arial'", "#FFFFFF");
	this.label.textAlign = "center";
	this.label.lineHeight = 20;
	this.label.setTransform(75,10);

	this.up = new cjs.Shape();
	this.up.graphics.f("#C92239").s().rr(0,0,150,40,20);

	this.over = new cjs.Shape();
	this.over.graphics.f("#E02B45").s().rr(0,0,150,40,20);

	this.down = new cjs.Shape();
	this.down.graphics.f("#87010D").s().rr(0,0,150,40,20);

	this.hit = new cjs.Shape();
	this.hit.graphics.f("#000000").s().rr(0,0,150,40,20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.up},{t:this.label}]}).to({state:[{t:this.over},{t:this.label}]},1).to({state:[{t:this.down},{t:this.label}]},1).to({state:[{t:this.hit}]},1).wait(1));

	this._renderFirstFrame();
}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,150,40);


// PanelArt: graphic used inside the InfoPanel
(lib.PanelArt = function(mode,startPosition,loop,reversed) {
	this.initialize(mode,startPosition,loop,{});

	this.box = new cjs.Shape();
	this.box.graphics.f("rgba(23,9,13,0.94)").ss(2).s("#C92239").rr(-210,-80,420,160,14);

	this.t1 = new cjs.Text("OPENING SINTACHAT PLUS...", "bold 24px 'Arial'", "#FFFFFF");
	this.t1.textAlign = "center"; this.t1.lineHeight = 36;
	this.t1.setTransform(0,-52);

	this.t2 = new cjs.Text("Open the Plus panel and pick a plan.", "15px 'Arial'", "#F3E9EC");
	this.t2.textAlign = "center"; this.t2.lineHeight = 20;
	this.t2.setTransform(0,-6);

	this.t3 = new cjs.Text("Pay via QR Ph: GCash, Maya or any bank app.", "bold 15px 'Arial'", "#C92239");
	this.t3.textAlign = "center"; this.t3.lineHeight = 20;
	this.t3.setTransform(0,18);

	this.t4 = new cjs.Text("Supporter ₱49/wk  ·  Plus ₱99/mo  ·  Pro ₱297/mo", "11px 'Arial'", "#C3AEB4");
	this.t4.textAlign = "center"; this.t4.lineHeight = 14;
	this.t4.setTransform(0,52);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.box},{t:this.t1},{t:this.t2},{t:this.t3},{t:this.t4}]}).wait(1));

	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.PanelArt, new cjs.Rectangle(-210,-80,420,160), null);


// InfoPanel: Movie Clip with a 10-frame pop-in Classic Tween, then stop()
(lib.InfoPanel = function(mode,startPosition,loop,reversed) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// PanelArt layer
	this.instance = new lib.PanelArt();
	this.instance.setTransform(0,0,0.8,0.8);
	this.instance.alpha = 0;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,alpha:1},9,cjs.Ease.get(1)).wait(1));

	this._renderFirstFrame();
}).prototype = getMCSymbolPrototype(lib.InfoPanel, new cjs.Rectangle(-210,-80,420,160), null);


// stage content:
(lib.banner = function(mode,startPosition,loop,reversed) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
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
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(120));

	// Button
	this.getSintaBtn = new lib.GetSintaButton();
	this.getSintaBtn.name = "getSintaBtn";
	this.getSintaBtn.setTransform(620,242);
	new cjs.ButtonHelper(this.getSintaBtn, 0, 1, 2, false, new lib.GetSintaButton(), 3);

	this.timeline.addTween(cjs.Tween.get(this.getSintaBtn).wait(120));

	// Info_Panel
	this.infoPanel = new lib.InfoPanel();
	this.infoPanel.name = "infoPanel";
	this.infoPanel.setTransform(400,150);

	this.timeline.addTween(cjs.Tween.get(this.infoPanel).wait(120));

	// Tagline (Classic Tween)
	this.tagline = new lib.Tagline();
	this.tagline.name = "tagline";
	this.tagline.setTransform(260.0,262.0);

	this.timeline.addTween(cjs.Tween.get(this.tagline).to({x:260.0,y:260.0},5).to({x:260.0,y:258.54},5).to({x:260.0,y:258.0},5).to({x:260.0,y:258.54},5).to({x:260.0,y:260.0},5).to({x:260.0,y:262.0},5).to({x:260.0,y:264.0},5).to({x:260.0,y:265.46},5).to({x:260.0,y:266.0},5).to({x:260.0,y:265.46},5).to({x:260.0,y:264.0},5).to({x:260.0,y:262.0},5).to({x:260.0,y:260.0},5).to({x:260.0,y:258.54},5).to({x:260.0,y:258.0},5).to({x:260.0,y:258.54},5).to({x:260.0,y:260.0},5).to({x:260.0,y:262.0},5).to({x:260.0,y:264.0},5).to({x:260.0,y:265.46},5).to({x:260.0,y:266.0},5).to({x:260.0,y:265.46},5).to({x:260.0,y:264.0},5).to({x:260.0,y:262.42},4).wait(1));

	// Title (Classic Tween)
	this.title = new lib.Title();
	this.title.name = "title";
	this.title.setTransform(180.0,30.8);

	this.timeline.addTween(cjs.Tween.get(this.title).to({x:180.0,y:33.0},5).to({x:180.0,y:36.0},5).to({x:180.0,y:39.0},5).to({x:180.0,y:41.2},5).to({x:180.0,y:42.0},5).to({x:180.0,y:41.2},5).to({x:180.0,y:39.0},5).to({x:180.0,y:36.0},5).to({x:180.0,y:33.0},5).to({x:180.0,y:30.8},5).to({x:180.0,y:30.0},5).to({x:180.0,y:30.8},5).to({x:180.0,y:33.0},5).to({x:180.0,y:36.0},5).to({x:180.0,y:39.0},5).to({x:180.0,y:41.2},5).to({x:180.0,y:42.0},5).to({x:180.0,y:41.2},5).to({x:180.0,y:39.0},5).to({x:180.0,y:36.0},5).to({x:180.0,y:33.0},5).to({x:180.0,y:30.8},5).to({x:180.0,y:30.0},5).to({x:180.0,y:30.52},4).wait(1));

	// Glow_Bar
	// Glow Bar: FRAME-BY-FRAME animation (a new hand-drawn keyframe every 3 frames)
	this.glow_0 = new cjs.Shape();
	this.glow_0.graphics.f("#C92239").s().rr(416.0,240,10,4,2);
	this.glow_1 = new cjs.Shape();
	this.glow_1.graphics.f("#C92239").s().rr(412.5,240,17,4,2);
	this.glow_2 = new cjs.Shape();
	this.glow_2.graphics.f("#C92239").s().rr(409.0,240,24,4,2);
	this.glow_3 = new cjs.Shape();
	this.glow_3.graphics.f("#C92239").s().rr(405.5,240,31,4,2);
	this.glow_4 = new cjs.Shape();
	this.glow_4.graphics.f("#C92239").s().rr(402.0,240,38,4,2);
	this.glow_5 = new cjs.Shape();
	this.glow_5.graphics.f("#C92239").s().rr(398.5,240,45,4,2);
	this.glow_6 = new cjs.Shape();
	this.glow_6.graphics.f("#C92239").s().rr(395.0,240,52,4,2);
	this.glow_7 = new cjs.Shape();
	this.glow_7.graphics.f("#C92239").s().rr(391.5,240,59,4,2);
	this.glow_8 = new cjs.Shape();
	this.glow_8.graphics.f("#C92239").s().rr(388.0,240,66,4,2);
	this.glow_9 = new cjs.Shape();
	this.glow_9.graphics.f("#C92239").s().rr(384.5,240,73,4,2);
	this.glow_10 = new cjs.Shape();
	this.glow_10.graphics.f("#C92239").s().rr(381.0,240,80,4,2);
	this.glow_11 = new cjs.Shape();
	this.glow_11.graphics.f("#C92239").s().rr(377.5,240,87,4,2);
	this.glow_12 = new cjs.Shape();
	this.glow_12.graphics.f("#C92239").s().rr(374.0,240,94,4,2);
	this.glow_13 = new cjs.Shape();
	this.glow_13.graphics.f("#C92239").s().rr(370.5,240,101,4,2);
	this.glow_14 = new cjs.Shape();
	this.glow_14.graphics.f("#C92239").s().rr(367.0,240,108,4,2);
	this.glow_15 = new cjs.Shape();
	this.glow_15.graphics.f("#C92239").s().rr(363.5,240,115,4,2);
	this.glow_16 = new cjs.Shape();
	this.glow_16.graphics.f("#C92239").s().rr(360.0,240,122,4,2);
	this.glow_17 = new cjs.Shape();
	this.glow_17.graphics.f("#C92239").s().rr(356.5,240,129,4,2);
	this.glow_18 = new cjs.Shape();
	this.glow_18.graphics.f("#C92239").s().rr(353.0,240,136,4,2);
	this.glow_19 = new cjs.Shape();
	this.glow_19.graphics.f("#C92239").s().rr(349.5,240,143,4,2);
	this.glow_20 = new cjs.Shape();
	this.glow_20.graphics.f("#C92239").s().rr(346.0,240,150,4,2);
	this.glow_21 = new cjs.Shape();
	this.glow_21.graphics.f("#C92239").s().rr(349.5,240,143,4,2);
	this.glow_22 = new cjs.Shape();
	this.glow_22.graphics.f("#C92239").s().rr(353.0,240,136,4,2);
	this.glow_23 = new cjs.Shape();
	this.glow_23.graphics.f("#C92239").s().rr(356.5,240,129,4,2);
	this.glow_24 = new cjs.Shape();
	this.glow_24.graphics.f("#C92239").s().rr(360.0,240,122,4,2);
	this.glow_25 = new cjs.Shape();
	this.glow_25.graphics.f("#C92239").s().rr(363.5,240,115,4,2);
	this.glow_26 = new cjs.Shape();
	this.glow_26.graphics.f("#C92239").s().rr(367.0,240,108,4,2);
	this.glow_27 = new cjs.Shape();
	this.glow_27.graphics.f("#C92239").s().rr(370.5,240,101,4,2);
	this.glow_28 = new cjs.Shape();
	this.glow_28.graphics.f("#C92239").s().rr(374.0,240,94,4,2);
	this.glow_29 = new cjs.Shape();
	this.glow_29.graphics.f("#C92239").s().rr(377.5,240,87,4,2);
	this.glow_30 = new cjs.Shape();
	this.glow_30.graphics.f("#C92239").s().rr(381.0,240,80,4,2);
	this.glow_31 = new cjs.Shape();
	this.glow_31.graphics.f("#C92239").s().rr(384.5,240,73,4,2);
	this.glow_32 = new cjs.Shape();
	this.glow_32.graphics.f("#C92239").s().rr(388.0,240,66,4,2);
	this.glow_33 = new cjs.Shape();
	this.glow_33.graphics.f("#C92239").s().rr(391.5,240,59,4,2);
	this.glow_34 = new cjs.Shape();
	this.glow_34.graphics.f("#C92239").s().rr(395.0,240,52,4,2);
	this.glow_35 = new cjs.Shape();
	this.glow_35.graphics.f("#C92239").s().rr(398.5,240,45,4,2);
	this.glow_36 = new cjs.Shape();
	this.glow_36.graphics.f("#C92239").s().rr(402.0,240,38,4,2);
	this.glow_37 = new cjs.Shape();
	this.glow_37.graphics.f("#C92239").s().rr(405.5,240,31,4,2);
	this.glow_38 = new cjs.Shape();
	this.glow_38.graphics.f("#C92239").s().rr(409.0,240,24,4,2);
	this.glow_39 = new cjs.Shape();
	this.glow_39.graphics.f("#C92239").s().rr(412.5,240,17,4,2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.glow_0}]},0).to({state:[{t:this.glow_1}]},3).to({state:[{t:this.glow_2}]},3).to({state:[{t:this.glow_3}]},3).to({state:[{t:this.glow_4}]},3).to({state:[{t:this.glow_5}]},3).to({state:[{t:this.glow_6}]},3).to({state:[{t:this.glow_7}]},3).to({state:[{t:this.glow_8}]},3).to({state:[{t:this.glow_9}]},3).to({state:[{t:this.glow_10}]},3).to({state:[{t:this.glow_11}]},3).to({state:[{t:this.glow_12}]},3).to({state:[{t:this.glow_13}]},3).to({state:[{t:this.glow_14}]},3).to({state:[{t:this.glow_15}]},3).to({state:[{t:this.glow_16}]},3).to({state:[{t:this.glow_17}]},3).to({state:[{t:this.glow_18}]},3).to({state:[{t:this.glow_19}]},3).to({state:[{t:this.glow_20}]},3).to({state:[{t:this.glow_21}]},3).to({state:[{t:this.glow_22}]},3).to({state:[{t:this.glow_23}]},3).to({state:[{t:this.glow_24}]},3).to({state:[{t:this.glow_25}]},3).to({state:[{t:this.glow_26}]},3).to({state:[{t:this.glow_27}]},3).to({state:[{t:this.glow_28}]},3).to({state:[{t:this.glow_29}]},3).to({state:[{t:this.glow_30}]},3).to({state:[{t:this.glow_31}]},3).to({state:[{t:this.glow_32}]},3).to({state:[{t:this.glow_33}]},3).to({state:[{t:this.glow_34}]},3).to({state:[{t:this.glow_35}]},3).to({state:[{t:this.glow_36}]},3).to({state:[{t:this.glow_37}]},3).to({state:[{t:this.glow_38}]},3).to({state:[{t:this.glow_39}]},3).wait(3));

	// Character (Classic Tween)
	this.character = new lib.Character();
	this.character.name = "character";
	this.character.setTransform(35.0,31.93);

	this.timeline.addTween(cjs.Tween.get(this.character).to({x:35.0,y:33.0},5).to({x:35.0,y:31.93},5).to({x:35.0,y:29.0},5).to({x:35.0,y:25.0},5).to({x:35.0,y:21.0},5).to({x:35.0,y:18.07},5).to({x:35.0,y:17.0},5).to({x:35.0,y:18.07},5).to({x:35.0,y:21.0},5).to({x:35.0,y:25.0},5).to({x:35.0,y:29.0},5).to({x:35.0,y:31.93},5).to({x:35.0,y:33.0},5).to({x:35.0,y:31.93},5).to({x:35.0,y:29.0},5).to({x:35.0,y:25.0},5).to({x:35.0,y:21.0},5).to({x:35.0,y:18.07},5).to({x:35.0,y:17.0},5).to({x:35.0,y:18.07},5).to({x:35.0,y:21.0},5).to({x:35.0,y:25.0},5).to({x:35.0,y:29.0},5).to({x:35.0,y:31.47},4).wait(1));

	// Lines (Classic Tween)
	this.lines = new lib.Lines();
	this.lines.name = "lines";
	this.lines.setTransform(419.998,150.004,1.32001,1.32001,2.8694,0,0,400.0,150.0);

	this.timeline.addTween(cjs.Tween.get(this.lines).to({scaleX:1.33,scaleY:1.33,rotation:3.4929,x:419.318,y:152.591},5).to({scaleX:1.33732,scaleY:1.33732,rotation:3.8786,x:417.325,y:155.003},5).to({scaleX:1.34,scaleY:1.34,rotation:3.9994,x:414.147,y:157.075},5).to({scaleX:1.33733,scaleY:1.33733,rotation:3.8481,x:410.002,y:158.656},5).to({scaleX:1.33,scaleY:1.33,rotation:3.4346,x:405.172,y:159.664},5).to({scaleX:1.32,scaleY:1.32,rotation:2.7869,x:399.999,y:159.998},5).to({scaleX:1.31,scaleY:1.31,rotation:1.9493,x:394.822,y:159.66},5).to({scaleX:1.30268,scaleY:1.30268,rotation:0.9787,x:389.999,y:158.663},5).to({scaleX:1.3,scaleY:1.3,rotation:-0.0586,x:385.859,y:157.068},5).to({scaleX:1.30268,scaleY:1.30268,rotation:-1.0917,x:382.679,y:154.998},5).to({scaleX:1.31,scaleY:1.31,rotation:-2.0504,x:380.684,y:152.586},5).to({scaleX:1.32001,scaleY:1.32001,rotation:-2.8694,x:380.002,y:150.001},5).to({scaleX:1.33,scaleY:1.33,rotation:-3.4929,x:380.687,y:147.407},5).to({scaleX:1.33732,scaleY:1.33732,rotation:-3.8786,x:382.683,y:144.995},5).to({scaleX:1.34,scaleY:1.34,rotation:-3.9994,x:385.855,y:142.927},5).to({scaleX:1.33733,scaleY:1.33733,rotation:-3.8481,x:390.007,y:141.337},5).to({scaleX:1.33,scaleY:1.33,rotation:-3.4346,x:394.826,y:140.339},5).to({scaleX:1.32,scaleY:1.32,rotation:-2.7869,x:400.003,y:140.004},5).to({scaleX:1.31,scaleY:1.31,rotation:-1.9493,x:405.18,y:140.342},5).to({scaleX:1.30268,scaleY:1.30268,rotation:-0.9787,x:410.003,y:141.343},5).to({scaleX:1.3,scaleY:1.3,rotation:0.0586,x:414.141,y:142.932},5).to({scaleX:1.30268,scaleY:1.30268,rotation:1.0917,x:417.323,y:145.004},5).to({scaleX:1.31,scaleY:1.31,rotation:2.0504,x:419.314,y:147.412},5).to({scaleX:1.31791,scaleY:1.31791,rotation:2.7195,x:419.972,y:149.476},4).wait(1));

	// Background
	this.instance = new lib.PSBANNERpsdAsset6();
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(120));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(400,150,400,150);
// library properties:
lib.properties = {
	id: 'CA4448F308DF484CA16F0D9E75CA50E4',
	width: 800,
	height: 300,
	fps: 30,
	color: "#17090D",
	opacity: 1.00,
	manifest: [
		{src:"images/PSBANNERpsdAsset2.png", id:"PSBANNERpsdAsset2"},
		{src:"images/PSBANNERpsdAsset3.png", id:"PSBANNERpsdAsset3"},
		{src:"images/PSBANNERpsdAsset4.png", id:"PSBANNERpsdAsset4"},
		{src:"images/PSBANNERpsdAsset5.png", id:"PSBANNERpsdAsset5"},
		{src:"images/PSBANNERpsdAsset6.png", id:"PSBANNERpsdAsset6"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['CA4448F308DF484CA16F0D9E75CA50E4'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {
	var lastW, lastH, lastS=1;
	window.addEventListener('resize', resizeCanvas);
	resizeCanvas();
	function resizeCanvas() {
		var w = lib.properties.width, h = lib.properties.height;
		var iw = window.innerWidth, ih=window.innerHeight;
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;
		if(isResp) {
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {
				sRatio = lastS;
			}
			else if(!isScale) {
				if(iw<w || ih<h)
					sRatio = Math.min(xRatio, yRatio);
			}
			else if(scaleType==1) {
				sRatio = Math.min(xRatio, yRatio);
			}
			else if(scaleType==2) {
				sRatio = Math.max(xRatio, yRatio);
			}
		}
		domContainers[0].width = w * pRatio * sRatio;
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {
			container.style.width = w * sRatio + 'px';
			container.style.height = h * sRatio + 'px';
		});
		stage.scaleX = pRatio*sRatio;
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;
		stage.tickOnUpdate = false;
		stage.update();
		stage.tickOnUpdate = true;
	}
}
an.handleSoundStreamOnTick = function(event) {}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;
