(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/dec_img.png", id:"dec_img"},
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"},
		{src:"library/images/storage_atlas_13.png", id:"storage_atlas_13"},
		{src:"library/images/storage_atlas_14.png", id:"storage_atlas_14"},
		{src:"library/images/storage_atlas_15.png", id:"storage_atlas_15"},
		{src:"library/images/storage_atlas_16.png", id:"storage_atlas_16"},
		{src:"library/images/storage_atlas_17.png", id:"storage_atlas_17"},
		{src:"library/images/storage_atlas_18.png", id:"storage_atlas_18"},
		{src:"library/images/storage_atlas_19.png", id:"storage_atlas_19"},
		{src:"library/images/storage_atlas_20.png", id:"storage_atlas_20"},
		{src:"library/images/storage_atlas_21.png", id:"storage_atlas_21"},
		{src:"library/images/storage_atlas_22.png", id:"storage_atlas_22"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_4", frames: [[0,0,599,1061]]},
		{name:"storage_atlas_5", frames: [[0,686,600,600],[602,686,600,600],[0,0,700,684]]},
		{name:"storage_atlas_6", frames: [[602,528,600,526],[0,0,600,526],[602,0,600,526],[0,528,600,526]]},
		{name:"storage_atlas_7", frames: [[0,426,1200,200],[691,0,404,405],[482,628,400,400],[0,0,689,424],[884,628,400,393],[0,628,480,480]]},
		{name:"storage_atlas_8", frames: [[0,395,325,400],[0,797,325,400],[784,382,325,400],[327,784,325,400],[654,784,325,400],[402,0,500,300],[904,0,380,380],[402,302,380,380],[0,0,400,393]]},
		{name:"storage_atlas_9", frames: [[0,0,325,400],[0,402,325,400],[0,804,325,400],[327,0,325,400],[654,0,325,400],[327,402,325,400],[327,804,325,400],[654,402,325,400],[654,804,325,400]]},
		{name:"storage_atlas_10", frames: [[0,0,325,400],[0,402,325,400],[0,804,325,400],[327,0,325,400],[654,0,325,400],[327,402,325,400],[327,804,325,400],[654,402,325,400],[654,804,325,400]]},
		{name:"storage_atlas_11", frames: [[0,0,325,400],[0,402,325,400],[0,804,325,400],[327,0,325,400],[654,0,325,400],[327,402,325,400],[327,804,325,400],[654,402,325,400],[654,804,325,400]]},
		{name:"storage_atlas_12", frames: [[0,0,325,400],[0,402,325,400],[0,804,325,400],[327,0,325,400],[654,0,302,397],[958,0,302,397],[654,399,302,397],[327,402,302,397],[958,399,302,397],[327,801,302,397],[631,798,302,397],[935,798,302,397]]},
		{name:"storage_atlas_13", frames: [[0,0,302,397],[0,399,302,397],[0,798,302,397],[304,0,302,397],[608,0,302,397],[912,0,302,397],[304,399,302,397],[304,798,302,397],[608,399,302,397],[912,399,302,397],[608,798,302,397],[912,798,302,397]]},
		{name:"storage_atlas_14", frames: [[838,552,265,400],[571,552,265,400],[304,552,265,400],[0,0,302,397],[0,399,302,397],[0,798,302,397],[304,0,410,274],[716,0,410,274],[304,276,410,274],[716,276,410,274]]},
		{name:"storage_atlas_15", frames: [[267,402,265,400],[267,804,265,400],[534,402,265,400],[534,804,265,400],[801,0,265,400],[801,402,265,400],[0,0,265,400],[0,402,265,400],[0,804,265,400],[267,0,265,400],[801,804,265,400],[534,0,265,400]]},
		{name:"storage_atlas_16", frames: [[0,0,265,400],[0,402,265,400],[267,0,265,400],[0,804,265,400],[534,908,300,320],[801,402,380,260],[267,402,265,400],[267,804,265,400],[534,0,265,400],[801,0,265,400],[534,402,265,400],[801,664,400,242],[836,908,254,373]]},
		{name:"storage_atlas_17", frames: [[0,906,296,296],[0,0,300,300],[302,0,300,300],[604,0,300,300],[906,0,300,300],[0,302,300,300],[302,302,300,300],[604,302,300,300],[906,302,300,300],[0,604,300,300],[302,604,300,300],[604,604,300,300],[906,604,296,296],[906,902,296,296],[298,1200,820,100],[298,906,370,220]]},
		{name:"storage_atlas_18", frames: [[770,118,200,300],[759,682,200,300],[0,222,370,220],[623,0,531,116],[372,0,249,306],[372,308,202,373],[576,682,181,372],[576,308,192,372],[0,444,268,269],[0,985,268,241],[0,715,250,268],[270,967,200,301],[252,715,250,250],[972,118,230,210],[759,984,230,210],[472,1056,230,210],[961,674,230,210],[975,330,230,210],[991,886,230,210],[0,0,370,220],[770,420,203,252]]},
		{name:"storage_atlas_19", frames: [[696,1060,416,114],[696,1176,416,114],[0,0,230,210],[232,0,230,210],[464,0,230,210],[696,0,230,210],[928,0,230,210],[0,212,230,210],[232,212,230,210],[464,212,230,210],[696,212,230,210],[928,212,230,210],[0,424,230,210],[232,424,230,210],[464,424,230,210],[696,424,230,210],[928,424,230,210],[0,636,230,210],[232,636,230,210],[464,636,230,210],[696,636,230,210],[928,636,230,210],[0,848,230,210],[232,848,230,210],[464,848,230,210],[696,848,230,210],[928,848,230,210],[0,1060,230,210],[232,1060,230,210],[464,1060,230,210]]},
		{name:"storage_atlas_20", frames: [[955,1000,190,190],[409,910,200,185],[611,1070,190,190],[611,960,342,108],[0,910,200,193],[409,1097,190,190],[910,728,182,230],[202,910,205,186],[202,1098,190,190],[0,1105,190,190],[0,0,240,180],[242,0,240,180],[484,0,240,180],[726,0,240,180],[968,0,240,180],[0,182,240,180],[242,182,240,180],[484,182,240,180],[726,182,240,180],[968,182,240,180],[0,364,240,180],[242,364,240,180],[484,364,240,180],[726,364,240,180],[968,364,240,180],[0,546,240,180],[242,546,240,180],[484,546,240,180],[726,546,240,180],[968,546,240,180],[0,728,240,180],[242,728,240,180],[484,728,240,180],[1094,728,154,270],[726,728,182,230]]},
		{name:"storage_atlas_21", frames: [[974,206,180,180],[741,696,161,160],[202,331,180,180],[1024,1044,200,112],[531,837,200,120],[384,331,180,180],[0,346,180,180],[0,1144,200,110],[506,564,161,179],[392,837,137,179],[566,372,160,190],[733,858,135,175],[1158,0,128,256],[382,0,220,160],[89,1062,280,80],[203,921,168,139],[1080,889,153,153],[955,388,160,190],[1117,388,160,190],[182,513,160,190],[344,513,160,190],[107,705,340,80],[604,0,186,188],[525,1111,150,142],[792,0,194,178],[766,362,187,171],[203,787,187,132],[728,535,186,159],[1080,727,160,160],[987,1158,180,120],[870,924,152,152],[998,580,80,335],[373,1018,150,150],[792,180,180,180],[584,190,180,180],[1080,580,181,145],[202,1170,200,107],[449,745,290,90],[0,528,105,282],[0,0,205,175],[988,0,168,204],[207,0,173,204],[0,812,87,270],[107,787,94,271],[382,162,200,167],[0,177,200,167],[916,580,80,342],[835,1078,150,147],[531,959,150,150],[683,1035,150,149]]},
		{name:"storage_atlas_22", frames: [[122,52,120,120],[244,52,120,120],[366,82,120,120],[1049,730,116,66],[610,161,70,202],[1026,122,120,120],[244,174,100,135],[758,764,90,50],[850,764,90,50],[552,283,43,67],[1004,764,43,67],[396,775,43,67],[441,775,43,67],[486,775,43,67],[1148,122,120,120],[708,125,120,120],[488,161,120,120],[0,174,120,120],[673,427,95,108],[1229,244,52,161],[346,204,100,130],[830,155,89,161],[448,283,102,127],[770,448,99,102],[682,247,113,115],[797,318,95,128],[1209,485,86,113],[871,511,86,113],[488,534,85,113],[575,534,85,113],[662,537,85,113],[749,552,85,113],[102,579,85,113],[189,579,85,113],[276,579,85,113],[1026,311,82,157],[871,448,48,48],[1026,470,80,124],[122,174,120,120],[207,353,180,60],[552,365,180,60],[207,415,180,60],[0,416,180,60],[1110,423,180,60],[389,427,180,60],[536,764,220,30],[1219,784,40,40],[973,489,50,97],[708,0,128,123],[382,0,220,80],[200,736,40,55],[488,489,40,43],[366,52,10,11],[102,478,69,94],[488,82,100,73],[389,336,57,60],[1108,485,99,100],[1270,0,23,38],[448,204,31,31],[1167,784,50,50],[84,736,40,147],[921,299,50,210],[942,0,50,297],[242,786,40,40],[284,786,40,40],[200,793,40,40],[531,796,40,40],[573,796,40,40],[615,796,40,40],[657,796,40,40],[699,796,40,40],[1049,798,40,40],[1091,798,40,40],[1110,311,117,110],[838,0,102,153],[994,0,30,487],[0,478,100,100],[571,427,100,105],[1026,0,120,120],[1148,0,120,120],[363,589,97,47],[386,489,100,98],[0,353,205,61],[1270,64,18,19],[1270,40,20,22],[1026,244,200,65],[0,311,337,40],[0,580,90,90],[1201,600,90,90],[1089,638,90,90],[1181,692,90,90],[242,694,90,90],[734,364,60,60],[942,764,60,60],[334,775,60,60],[0,52,120,120],[182,477,100,100],[604,0,102,159],[126,736,72,73],[0,736,82,82],[959,596,240,40],[836,638,240,40],[363,649,240,40],[605,680,240,40],[847,680,240,40],[363,691,240,40],[0,694,240,40],[605,722,240,40],[847,722,200,40],[334,733,200,40],[0,0,380,50],[284,477,100,100]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.again_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_for_pointer_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.b1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banka2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banka3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banka_candle_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banka_decor0_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banka_decor1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.banka_decor2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.banka_decor3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.banka_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.banka_uzor0_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.banka_uzor1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.banka_uzor2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banka_uzor3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.banka_uzor4_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.banka_uzor5_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.banka_uzor6_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.bankav_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bankav_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bankav_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.bankav_4_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.beard_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.bg_large_buttons_ny_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bg_small_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bg_title_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.blesk1_inv_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.blick1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.broken_egg1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.broken_egg2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.butter1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.butter2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.butter3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.color4_inv_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.cook1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.cookie_base0_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.cookie_base_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_3_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_4_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_5_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_6_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_7_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.cookie_decor_8_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_0_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_10_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_11_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_1_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_2_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_4_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_5_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_6_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_7_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_8_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_9_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.cookie_glazur_contur_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_0_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_10_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_11_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_12_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_1_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_2_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_3_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_4_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_5_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_6_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_7_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_8_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.cookie_uzor_9_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.corner_filters_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.credits_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.curtain_1_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_3_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_4_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.dec_img = function() {
	this.initialize(img.dec_img);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,2248,120);


(lib.egg_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.eggs_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.filters_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.filters_exit_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.filters_open_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.flame1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.flame2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.flame3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.flame4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.flame5_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.flour1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.flour_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.forma_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.frame_location_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.free_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.free_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.ga1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.ga2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.ga3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.ga4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.ga5_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.ga6_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.ga7_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.ga8_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.ga9_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.gb1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.gb2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.gb3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.gh1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.gh2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.gh3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.gh4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.gh5_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.gh6_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.gh7_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.gh8_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.gh9_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.girl_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.glazur10_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.glazur11_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.glazur1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.glazur2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.glazur3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.glazur4_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.glazur5_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.glazur6_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.glazur7_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.glazur8_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.glazur9_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.glue1_inv_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.glue2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.gnom_accessory1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.gnom_accessory2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.gnom_accessory3_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.gnom_accessory4_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.gnom_accessory5_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.gnom_accessory6_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.gnom_accessory7_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.gnom_accessory8_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.gnom_accessory9_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.gnom_beard1_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.gnom_beard2_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.gnom_beard3_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.gnom_body_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.gnom_front_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.gnom_hat1_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.gnom_hat2_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.gnom_hat3_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.gnom_hat4_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.gnom_hat5_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.gnom_hat6_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.gnom_hat7_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.gnom_hat8_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.gnom_hat9_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.hint_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.hint_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_arrow_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_de_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_es_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.indicator_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.indicator_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.instruction_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.kapla1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.karton_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.karton_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.karton_3_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.karton_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.karton_4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.karton_5_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.karton_5_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.karton_6_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.kley2_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.krahmal_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.krahmal_inv_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.krishka1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.krishka2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.krishka3_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.krishka4_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.krishka5_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.location_0_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.logotype_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.lower_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.more_games_10_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.more_games_11_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.more_games_12_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.more_games_13_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.more_games_14_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.more_games_15_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.more_games_16_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.more_games_17_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.more_games_18_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.more_games_19_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.nav_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.next_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.nose_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.pena1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.pena_inv_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.pencil_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.penna_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.photo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.photo_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.pine_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.pine_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.pine_3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.plate2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.plate_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.plita1_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.plita2_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.plita3_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.plita4_img = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.protiven1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.protiven2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.protiven_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_0_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.redirect_0_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.redirect_1_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.redirect_2_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.ribbon2_j_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.ribbon_j_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_23_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_24_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_25_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_26_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_27_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_28_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_29_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_30_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_31_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_32_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_33_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.scrissor1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.scrissor2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.scrissors_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.shar_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib.shar_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.shugar1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.shugar2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.skalka_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.slime_cook1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.slime_cook3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.snow_logo_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.snowflake_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(87);
}).prototype = p = new cjs.Sprite();



(lib.snowflake_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(88);
}).prototype = p = new cjs.Sprite();



(lib.snowflake_3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(89);
}).prototype = p = new cjs.Sprite();



(lib.snowflake_4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(90);
}).prototype = p = new cjs.Sprite();



(lib.snowflake_5_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(91);
}).prototype = p = new cjs.Sprite();



(lib.snowflake_6_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(92);
}).prototype = p = new cjs.Sprite();



(lib.snowflake_7_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(93);
}).prototype = p = new cjs.Sprite();



(lib.snowflake_8_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(94);
}).prototype = p = new cjs.Sprite();



(lib.sock1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.sock2_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.sock2_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.sock3_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.sock3_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.sock4_1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.sock4_2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.sock4_3_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.sock4_5_img = function() {
	this.spriteSheet = ss["storage_atlas_20"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(95);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(96);
}).prototype = p = new cjs.Sprite();



(lib.sovok1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.sovok2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.spoon_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.spoon_inv_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(97);
}).prototype = p = new cjs.Sprite();



(lib.star1_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.star2_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.star3_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(98);
}).prototype = p = new cjs.Sprite();



(lib.star4_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(99);
}).prototype = p = new cjs.Sprite();



(lib.star5_img = function() {
	this.spriteSheet = ss["storage_atlas_21"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.table_2_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.table_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.testo2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.testo_img = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.title_en_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_en_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(100);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(101);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_en_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(102);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(103);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_en_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(104);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(105);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_en_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(106);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(107);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(108);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(109);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(110);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_22"];
	this.gotoAndStop(111);
}).prototype = p = new cjs.Sprite();



(lib.vata_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_redirect_img();
	this.instance.setTransform(-190,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-25,380,50);
p.frameBounds = [rect];


(lib.redirect_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_2_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_1_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_0_img();
	this.instance.setTransform(-200,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.redirect_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhdvAu3MAAAhdtMC7fAAAMAAABdtg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("AiVAAICVhiICWBiIiWBjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F82991").s().p("AkqAAIEqjGIErDGIkrDHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-20,60,40);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],5.8,10.1,-7.6,-13.1).s().p("AhHCHQhAgCgYgqQgXgoAdg2QAeg5BEgmQBAgmA/ACQBAACAYApQAXApgeA2QgdA4hCAnQg+Akg9AAIgGAAg");
	this.shape.setTransform(-54,-91.1,1.97,1.97);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],-2.2,5.9,3,-7.9).s().p("AgUA7QglgHgUgVQgUgVAKgXQAJgZAggMQAhgOAjAHQAlAFAUAVQATAWgJAWQgKAZggAMQgXAKgYAAQgKAAgKgBg");
	this.shape_1.setTransform(0.2,-117.4,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// graph
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#FFFFFF","rgba(255,255,255,0)"],[0,0.976],-0.8,-102.7,-0.7,33.2).s().p("AmUFDQioiGABi9QgBi9CoiGQCoiGDsAAQDtAACoCGQCnCGAAC9QAAC9inCGQioCGjtABQjsgBioiGg");
	this.shape_2.setTransform(0.5,-47.8,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// graph
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(152,172,255,0)","#BFC2FF"],[0,1],0.5,4.5,0.5,38.5).s().p("Am5B1QivitgIjzQALC0CsB/QC3CKECAAQEDAAC4iKQCph/ANiyQgJDyitCsQi4C3kDAAQkCAAi3i3g");
	this.shape_3.setTransform(0,64.1,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// graph
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["rgba(255,145,175,0)","#E023A0","rgba(205,24,144,0)"],[0,0.667,1],17,-23,0,17,-23,112.1).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_4.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// graph
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#F252BC","#F87BCE"],[0,1],0,63,0,-69).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_5.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// graph
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.2)").s().p("AvcPeQmbmaAApEQAApDGbmZQGZmbJDAAQJEAAGaGbQGZGZAAJDQAAJEmZGaQmaGZpEAAQpDAAmZmZg");
	this.shape_6.setTransform(4.7,4.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#FFCCFF"],[0,1],0,-59.9,0,60).s().p("AmoJIQgZgRgPgbQgOgeAAggIAAu7QAAggAOgeQAPgbAZgRQAZgQAdAAQAdAAAaAQILkHfQAZARAPAcQAOAcAAAfQAAAggOAcQgPAcgZARIrkHfQgaAQgdAAQgdAAgZgQg");
	this.shape.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A07FeQigAAAAihIAAl5QAAihCgAAMAp3AAAQCgAAAAChIAAF5QAAChigAAg");
	this.shape.setTransform(150,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,70);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("A0TgGIAAhkMAonAAAIAABkQqGBxqKAAQqIAAqPhxg");
	this.shape.setTransform(130,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,21.5);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#F77EBB","#F82991"],[0,1],0,17,0,-17).s().p("Ax8CqQhHAAgygyQgygyABhGQgBhFAygyQAygyBHABMAj5AAAQBHgBAyAyQAxAyAABFQAABGgxAyQgyAyhHAAg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#F77EBB","#F82991"],[0,1],0,-25,0,25).s().p("AyvD5QhTABg6g7Qg6g7AAhTIAAhiQAAhTA6g6QA6g6BTAAMAlfAAAQBTAAA6A6QA6A6ABBTIAABiQgBBTg6A7Qg6A7hTgBg");
	this.shape_1.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,280,50);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66CCFF","#6699FF","#66CCFF"],[0,0.494,1],20,15,20,-15).s().p("A0TCVIAAkqMAonAAAIAAEqg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,30);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F82991").s().p("AgKDkQgUgHgWgOQhZgygrgmQgygsgdgwQgkg5ABg4QAAhRA/glQApgZAxAAQA5AAAnAZQAcAQAVAgQAVggAdgQQAmgZA6AAQAyAAAoAZQBAAlAABRQAAA4gkA5QgdAwgyAsQgrAmhZAyQgWAOgTAHQgHACgFAAQgFAAgFgCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-23,60,46.1);
p.frameBounds = [rect];


(lib.preloader_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.instruction_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.text = new cjs.Text("text", "100px 'Arial'");
	this.text.lineHeight = 114;
	this.text.lineWidth = 317;
	this.text.setTransform(-158.4,-55.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160.4,-57.8,321,115.8);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.wardrobe_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_img();
	this.instance.setTransform(-230,-230,0.958,0.958);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-230,-230,460,460);
p.frameBounds = [rect];


(lib.vata = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.vata_img();
	this.instance.setTransform(-101.5,-126);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-101.5,-126,203,252);
p.frameBounds = [rect];


(lib.title_filter_body_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_en_img();
	this.instance.setTransform(-100,-20);

	this.instance_1 = new lib.title_filter_ru_img();
	this.instance_1.setTransform(-100,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-20,200,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_3_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_3_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.title_filter_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_2_en_img();

	this.instance_1 = new lib.title_filter_2_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,240,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_1_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_1_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, new cjs.Rectangle(0,0,240,40)];


(lib.title_filter_body_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_0_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_0_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.testo2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.testo2_img();
	this.instance.setTransform(-200,-196.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-196.5,400,393);
p.frameBounds = [rect];


(lib.testo = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.testo_img();
	this.instance.setTransform(-200,-196.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-196.5,400,393);
p.frameBounds = [rect];


(lib.table_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.table_img();
	this.instance.setTransform(-410,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-410,-50,820,100);
p.frameBounds = [rect];


(lib.table_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.table_2_img();
	this.instance.setTransform(-242,-236.5,0.692,0.692);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-242,-236.5,484.1,473.1);
p.frameBounds = [rect];


(lib.star_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.star1_img();
	this.instance.setTransform(-30.6,-30,0.408,0.408);

	this.instance_1 = new lib.star2_img();
	this.instance_1.setTransform(-35.3,-26.2,0.448,0.448);

	this.instance_2 = new lib.star3_img();
	this.instance_2.setTransform(-38.3,-29.3);

	this.instance_3 = new lib.star4_img();
	this.instance_3.setTransform(-42.3,-30.2,0.926,0.926);

	this.instance_4 = new lib.star5_img();
	this.instance_4.setTransform(-38.4,-24.5,0.476,0.476);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30.6,-30,61.2,60);
p.frameBounds = [rect, new cjs.Rectangle(-35.3,-26.2,67.2,67.2), new cjs.Rectangle(-38.3,-29.3,72,73), new cjs.Rectangle(-42.3,-30.2,75.9,75.9), new cjs.Rectangle(-38.4,-24.5,71.4,71), null];


(lib.star_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.star5_img();
	this.instance.setTransform(-47.5,-47.2,0.634,0.634);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnKHLQi/i+ABkNQgBkMC/i+QC/i+ELAAQEOAAC9C+QC+C+AAEMQAAENi+C+Qi9C/kOgBQkLABi/i/g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect];


(lib.star_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.star4_img();
	this.instance.setTransform(-41,-41);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnKHLQi/i+ABkNQgBkMC/i+QC/i+ELAAQEOAAC9C+QC+C+AAEMQAAENi+C+Qi9C/kOgBQkLABi/i/g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect];


(lib.star_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.star3_img();
	this.instance.setTransform(-36,-36.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnKHLQi/i+ABkNQgBkMC/i+QC/i+ELAAQEOAAC9C+QC+C+AAEMQAAENi+C+Qi9C/kOgBQkLABi/i/g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect];


(lib.star_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.star2_img();
	this.instance.setTransform(-43.3,-43.4,0.578,0.578);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnKHLQi/i+ABkNQgBkMC/i+QC/i+ELAAQEOAAC9C+QC+C+AAEMQAAENi+C+Qi9C/kOgBQkLABi/i/g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect];


(lib.star_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.star1_img();
	this.instance.setTransform(-44.3,-43.5,0.591,0.591);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnKHLQi/i+ABkNQgBkMC/i+QC/i+ELAAQEOAAC9C+QC+C+AAEMQAAENi+C+Qi9C/kOgBQkLABi/i/g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65,-65,130,130);
p.frameBounds = [rect];


(lib.spoon_inv = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.spoon_inv_img();
	this.instance.setTransform(-51,-79.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51,-79.5,102,159);
p.frameBounds = [rect];


(lib.spoon = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.spoon_img();
	this.instance.setTransform(-40,-171);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-171,80,342);
p.frameBounds = [rect];


(lib.sovok2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sovok2_img();
	this.instance.setTransform(-100,-83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-83.5,200,167);
p.frameBounds = [rect];


(lib.sovok1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sovok1_img();
	this.instance.setTransform(-100,-83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-83.5,200,167);
p.frameBounds = [rect];


(lib.sock4_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sock4_5_img();
	this.instance.setTransform(-91,-115);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91,-115,182,230);
p.frameBounds = [rect];


(lib.sock4_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sock4_3_img();
	this.instance.setTransform(-77,135,1,1,0,180,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77,-135,154,270);
p.frameBounds = [rect];


(lib.sock4_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sock4_2_img();
	this.instance.setTransform(-47,-135.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-47,-135.5,94,271);
p.frameBounds = [rect];


(lib.sock4_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sock4_1_img();
	this.instance.setTransform(-43.5,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43.5,-135,87,270);
p.frameBounds = [rect];


(lib.sock3_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sock3_2_img();
	this.instance.setTransform(-86.5,-102);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86.5,-102,173,204);
p.frameBounds = [rect];


(lib.sock3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sock3_1_img();
	this.instance.setTransform(-84,-102);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84,-102,168,204);
p.frameBounds = [rect];


(lib.sock2_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sock2_2_img();
	this.instance.setTransform(-102.5,-87.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-102.5,-87.5,205,175);
p.frameBounds = [rect];


(lib.sock2_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sock2_1_img();
	this.instance.setTransform(-52.5,-141);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52.5,-141,105,282);
p.frameBounds = [rect];


(lib.sock1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.sock1_img();
	this.instance.setTransform(-127,-186.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-127,-186.5,254,373);
p.frameBounds = [rect];


(lib.slime_cook3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.slime_cook3_img();
	this.instance.setTransform(-148,-148);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-148,-148,296,296);
p.frameBounds = [rect];


(lib.slime_cook1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.slime_cook1_img();
	this.instance.setTransform(-148,-148);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-148,-148,296,296);
p.frameBounds = [rect];


(lib.skalka = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.skalka_img();
	this.instance.setTransform(-168.5,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-168.5,-20,337,40);
p.frameBounds = [rect];


(lib.shugar2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shugar2_img();
	this.instance.setTransform(-100,-32.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-32.5,200,65);
p.frameBounds = [rect];


(lib.shugar1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shugar1_img();
	this.instance.setTransform(-74.8,-40,0.749,0.749);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-74.8,-40,149.8,80.1);
p.frameBounds = [rect];


(lib.set_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFgQiTiSAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCSQiTCUjOAAQjNAAiTiUg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.semicircular_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.semicircular_arrow_1_img();
	this.instance.setTransform(-120,-90);

	this.instance_1 = new lib.semicircular_arrow_2_img();
	this.instance_1.setTransform(-120,-90);

	this.instance_2 = new lib.semicircular_arrow_3_img();
	this.instance_2.setTransform(-120,-90);

	this.instance_3 = new lib.semicircular_arrow_4_img();
	this.instance_3.setTransform(-120,-90);

	this.instance_4 = new lib.semicircular_arrow_5_img();
	this.instance_4.setTransform(-120,-90);

	this.instance_5 = new lib.semicircular_arrow_6_img();
	this.instance_5.setTransform(-120,-90);

	this.instance_6 = new lib.semicircular_arrow_7_img();
	this.instance_6.setTransform(-120,-90);

	this.instance_7 = new lib.semicircular_arrow_8_img();
	this.instance_7.setTransform(-120,-90);

	this.instance_8 = new lib.semicircular_arrow_9_img();
	this.instance_8.setTransform(-120,-90);

	this.instance_9 = new lib.semicircular_arrow_10_img();
	this.instance_9.setTransform(-120,-90);

	this.instance_10 = new lib.semicircular_arrow_11_img();
	this.instance_10.setTransform(-120,-90);

	this.instance_11 = new lib.semicircular_arrow_12_img();
	this.instance_11.setTransform(-120,-90);

	this.instance_12 = new lib.semicircular_arrow_13_img();
	this.instance_12.setTransform(-120,-90);

	this.instance_13 = new lib.semicircular_arrow_14_img();
	this.instance_13.setTransform(-120,-90);

	this.instance_14 = new lib.semicircular_arrow_15_img();
	this.instance_14.setTransform(-120,-90);

	this.instance_15 = new lib.semicircular_arrow_16_img();
	this.instance_15.setTransform(-120,-90);

	this.instance_16 = new lib.semicircular_arrow_17_img();
	this.instance_16.setTransform(-120,-90);

	this.instance_17 = new lib.semicircular_arrow_18_img();
	this.instance_17.setTransform(-120,-90);

	this.instance_18 = new lib.semicircular_arrow_19_img();
	this.instance_18.setTransform(-120,-90);

	this.instance_19 = new lib.semicircular_arrow_20_img();
	this.instance_19.setTransform(-120,-90);

	this.instance_20 = new lib.semicircular_arrow_21_img();
	this.instance_20.setTransform(-120,-90);

	this.instance_21 = new lib.semicircular_arrow_22_img();
	this.instance_21.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[]},1).wait(3));

	// bg
	this.instance_22 = new lib.semicircular_arrow_0_img();
	this.instance_22.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(28));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-90,240,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.scrissor2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.scrissor2_img();
	this.instance.setTransform(-79.4,-75.5,1.025,1.025,27);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-107.8,-75.5,215.6,151);
p.frameBounds = [rect];


(lib.scrissor1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.scrissor1_img();
	this.instance.setTransform(-6.5,-118.6,1.025,1.025,48.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-117.2,-118.6,234.5,237.4);
p.frameBounds = [rect];


(lib.scrissor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.scrissors_img();
	this.instance.setTransform(-64.9,-10.9,0.163,0.163,-22.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64.9,-53,129.9,106.1);
p.frameBounds = [rect];


(lib.round_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.round_arrow_1_img();
	this.instance.setTransform(-115,-105);

	this.instance_1 = new lib.round_arrow_2_img();
	this.instance_1.setTransform(-115,-105);

	this.instance_2 = new lib.round_arrow_3_img();
	this.instance_2.setTransform(-115,-105);

	this.instance_3 = new lib.round_arrow_4_img();
	this.instance_3.setTransform(-115,-105);

	this.instance_4 = new lib.round_arrow_5_img();
	this.instance_4.setTransform(-115,-105);

	this.instance_5 = new lib.round_arrow_6_img();
	this.instance_5.setTransform(-115,-105);

	this.instance_6 = new lib.round_arrow_7_img();
	this.instance_6.setTransform(-115,-105);

	this.instance_7 = new lib.round_arrow_8_img();
	this.instance_7.setTransform(-115,-105);

	this.instance_8 = new lib.round_arrow_9_img();
	this.instance_8.setTransform(-115,-105);

	this.instance_9 = new lib.round_arrow_10_img();
	this.instance_9.setTransform(-115,-105);

	this.instance_10 = new lib.round_arrow_11_img();
	this.instance_10.setTransform(-115,-105);

	this.instance_11 = new lib.round_arrow_12_img();
	this.instance_11.setTransform(-115,-105);

	this.instance_12 = new lib.round_arrow_13_img();
	this.instance_12.setTransform(-115,-105);

	this.instance_13 = new lib.round_arrow_14_img();
	this.instance_13.setTransform(-115,-105);

	this.instance_14 = new lib.round_arrow_15_img();
	this.instance_14.setTransform(-115,-105);

	this.instance_15 = new lib.round_arrow_16_img();
	this.instance_15.setTransform(-115,-105);

	this.instance_16 = new lib.round_arrow_17_img();
	this.instance_16.setTransform(-115,-105);

	this.instance_17 = new lib.round_arrow_18_img();
	this.instance_17.setTransform(-115,-105);

	this.instance_18 = new lib.round_arrow_19_img();
	this.instance_18.setTransform(-115,-105);
	this.instance_18._off = true;

	this.instance_19 = new lib.round_arrow_20_img();
	this.instance_19.setTransform(-115,-105);

	this.instance_20 = new lib.round_arrow_21_img();
	this.instance_20.setTransform(-115,-105);

	this.instance_21 = new lib.round_arrow_22_img();
	this.instance_21.setTransform(-115,-105);

	this.instance_22 = new lib.round_arrow_23_img();
	this.instance_22.setTransform(-115,-105);

	this.instance_23 = new lib.round_arrow_24_img();
	this.instance_23.setTransform(-115,-105);

	this.instance_24 = new lib.round_arrow_25_img();
	this.instance_24.setTransform(-115,-105);

	this.instance_25 = new lib.round_arrow_26_img();
	this.instance_25.setTransform(-115,-105);

	this.instance_26 = new lib.round_arrow_27_img();
	this.instance_26.setTransform(-115,-105);

	this.instance_27 = new lib.round_arrow_28_img();
	this.instance_27.setTransform(-115,-105);

	this.instance_28 = new lib.round_arrow_29_img();
	this.instance_28.setTransform(-115,-105);

	this.instance_29 = new lib.round_arrow_30_img();
	this.instance_29.setTransform(-115,-105);

	this.instance_30 = new lib.round_arrow_31_img();
	this.instance_30.setTransform(-115,-105);

	this.instance_31 = new lib.round_arrow_32_img();
	this.instance_31.setTransform(-115,-105);

	this.instance_32 = new lib.round_arrow_33_img();
	this.instance_32.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[]},1).wait(3));
	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(19).to({_off:false},0).wait(3).to({_off:true},1).wait(17));

	// bg
	this.instance_33 = new lib.round_arrow_0_img();
	this.instance_33.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-105,230,210);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.ribbon2_j = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ribbon2_j_img();
	this.instance.setTransform(-48.5,-23.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-48.5,-23.5,97,47);
p.frameBounds = [rect];


(lib.ribbon_j = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ribbon_j_img();
	this.instance.setTransform(-50,-49);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-49,100,98);
p.frameBounds = [rect];


(lib.protiven2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.protiven2_img();
	this.instance.setTransform(-208,-57);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-208,-57,416,114);
p.frameBounds = [rect];


(lib.protiven1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.protiven1_img();
	this.instance.setTransform(-208,-57);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-208,-57,416,114);
p.frameBounds = [rect];


(lib.protiven = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.protiven_img();
	this.instance.setTransform(-200,-121);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-121,400,242);
p.frameBounds = [rect];


(lib.plita4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.plita4_img();
	this.instance.setTransform(-226,-198.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-226,-198.2,452.1,396.4);
p.frameBounds = [rect];


(lib.plita3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.plita3_img();
	this.instance.setTransform(-226,-198.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-226,-198.2,452.1,396.4);
p.frameBounds = [rect];


(lib.plita2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.plita2_img();
	this.instance.setTransform(-226,-198.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-226,-198.2,452.1,396.4);
p.frameBounds = [rect];


(lib.plita1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.plita1_img();
	this.instance.setTransform(-226,-198.2,0.753,0.753);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-226,-198.2,452.1,396.4);
p.frameBounds = [rect];


(lib.plate2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.shar_0_2_img();
	this.instance.setTransform(24.1,30);

	this.instance_1 = new lib.shar_0_2_img();
	this.instance_1.setTransform(44.1,8);

	this.instance_2 = new lib.shar_0_2_img();
	this.instance_2.setTransform(13.3,-14);

	this.instance_3 = new lib.shar_0_2_img();
	this.instance_3.setTransform(-58.4,-19.6);

	this.instance_4 = new lib.shar_0_2_img();
	this.instance_4.setTransform(-38.4,-41.6);

	this.instance_5 = new lib.shar_0_2_img();
	this.instance_5.setTransform(-69.3,-63.6);

	this.instance_6 = new lib.shar_0_2_img();
	this.instance_6.setTransform(41.9,-6);

	this.instance_7 = new lib.shar_0_2_img();
	this.instance_7.setTransform(61.9,-28);

	this.instance_8 = new lib.shar_0_2_img();
	this.instance_8.setTransform(31.1,-50);

	this.instance_9 = new lib.shar_0_2_img();
	this.instance_9.setTransform(10.7,-37.4);

	this.instance_10 = new lib.shar_0_2_img();
	this.instance_10.setTransform(30.7,-59.4);

	this.instance_11 = new lib.shar_0_2_img();
	this.instance_11.setTransform(-0.2,-81.4);

	this.instance_12 = new lib.shar_0_2_img();
	this.instance_12.setTransform(-20.2,-37.4);

	this.instance_13 = new lib.shar_0_2_img();
	this.instance_13.setTransform(-0.2,-59.4);

	this.instance_14 = new lib.shar_0_2_img();
	this.instance_14.setTransform(-31,-81.4);

	this.instance_15 = new lib.shar_0_1_img();
	this.instance_15.setTransform(13.1,38);

	this.instance_16 = new lib.shar_0_1_img();
	this.instance_16.setTransform(31.1,28.5);

	this.instance_17 = new lib.shar_0_1_img();
	this.instance_17.setTransform(31.1,43.7);

	this.instance_18 = new lib.shar_0_1_img();
	this.instance_18.setTransform(44.1,24.7);

	this.instance_19 = new lib.shar_0_1_img();
	this.instance_19.setTransform(13.1,19);

	this.instance_20 = new lib.shar_0_1_img();
	this.instance_20.setTransform(26.1,0);

	this.instance_21 = new lib.shar_0_1_img();
	this.instance_21.setTransform(-31,41.1);

	this.instance_22 = new lib.shar_0_1_img();
	this.instance_22.setTransform(-13,31.6);

	this.instance_23 = new lib.shar_0_1_img();
	this.instance_23.setTransform(-13,46.8);

	this.instance_24 = new lib.shar_0_1_img();
	this.instance_24.setTransform(0,27.8);

	this.instance_25 = new lib.shar_0_1_img();
	this.instance_25.setTransform(-31,22.1);

	this.instance_26 = new lib.shar_0_1_img();
	this.instance_26.setTransform(-18,3.1);

	this.instance_27 = new lib.shar_0_1_img();
	this.instance_27.setTransform(-73.4,16.5);

	this.instance_28 = new lib.shar_0_1_img();
	this.instance_28.setTransform(-55.4,7);

	this.instance_29 = new lib.shar_0_1_img();
	this.instance_29.setTransform(-55.4,22.1);

	this.instance_30 = new lib.shar_0_1_img();
	this.instance_30.setTransform(-42.4,3.1);

	this.instance_31 = new lib.shar_0_1_img();
	this.instance_31.setTransform(-73.4,-2.5);

	this.instance_32 = new lib.shar_0_1_img();
	this.instance_32.setTransform(-60.4,-21.5);

	this.instance_33 = new lib.shar_0_1_img();
	this.instance_33.setTransform(0,-12);

	this.instance_34 = new lib.shar_0_1_img();
	this.instance_34.setTransform(18,-21.5);

	this.instance_35 = new lib.shar_0_1_img();
	this.instance_35.setTransform(18,-6.4);

	this.instance_36 = new lib.shar_0_1_img();
	this.instance_36.setTransform(31.1,-25.4);

	this.instance_37 = new lib.shar_0_1_img();
	this.instance_37.setTransform(0,-31);

	this.instance_38 = new lib.shar_0_1_img();
	this.instance_38.setTransform(13.1,-50);

	this.instance_39 = new lib.shar_0_1_img();
	this.instance_39.setTransform(-37.4,-21.1);

	this.instance_40 = new lib.shar_0_1_img();
	this.instance_40.setTransform(-19.4,-30.6);

	this.instance_41 = new lib.shar_0_1_img();
	this.instance_41.setTransform(-19.4,-15.4);

	this.instance_42 = new lib.shar_0_1_img();
	this.instance_42.setTransform(-6.4,-34.4);

	this.instance_43 = new lib.shar_0_1_img();
	this.instance_43.setTransform(-37.4,-40.1);

	this.instance_44 = new lib.shar_0_1_img();
	this.instance_44.setTransform(-24.4,-59.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_44},{t:this.instance_43},{t:this.instance_42},{t:this.instance_41},{t:this.instance_40},{t:this.instance_39},{t:this.instance_38},{t:this.instance_37},{t:this.instance_36},{t:this.instance_35},{t:this.instance_34},{t:this.instance_33},{t:this.instance_32},{t:this.instance_31},{t:this.instance_30},{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_45 = new lib.plate2_img();
	this.instance_45.setTransform(-125,-125);

	this.timeline.addTween(cjs.Tween.get(this.instance_45).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-125,250,250);
p.frameBounds = [rect];


(lib.plate = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.plate_img();
	this.instance.setTransform(-202,-202.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202,-202.5,404,405);
p.frameBounds = [rect];


(lib.pine_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pine_3_img();
	this.instance.setTransform(-50,-52.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-52.5,100,105);
p.frameBounds = [rect];


(lib.pine_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pine_2_img();
	this.instance.setTransform(-100,-150.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-150.5,200,301);
p.frameBounds = [rect];


(lib.pine_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pine_1_img();
	this.instance.setTransform(-125,-134);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-134,250,268);
p.frameBounds = [rect];


(lib.penna = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.penna_img();
	this.instance.setTransform(-40,-167.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-167.5,80,335);
p.frameBounds = [rect];


(lib.pencil = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pencil_img();
	this.instance.setTransform(-15,-243.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-15,-243.5,30,487);
p.frameBounds = [rect];


(lib.pena1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pena1_img();
	this.instance.setTransform(-58.5,-55);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58.5,-55,117,110);
p.frameBounds = [rect];


(lib.pena_inv = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pena_inv_img();
	this.instance.setTransform(-51,-76.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-51,-76.5,102,153);
p.frameBounds = [rect];


(lib.object_27_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqfKfQkVkWgBmJQABmIEVkXQEXkVGIgBQGJABEWEVQEXEXAAGIQAAGJkXEWQkWEXmJAAQmIAAkXkXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_26_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A2EWFQpLpKABs7QgBs7JLpJQJJpLM7ABQM8gBJJJLQJLJJgBM7QABM7pLJKQpJJLs8gBQs7ABpJpLg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.object_25_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoRISQjbjcAAk2QAAk1DbjcQDcjcE1ABQE2gBDcDcQDcDcgBE1QABE2jcDcQjcDck2gBQk1ABjcjcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_25_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIMJQlClBAAnIQAAnGFClCQFClCHGAAQHIAAFBFCQFCFCAAHGQAAHIlCFBQlBFCnIAAQnGAAlClCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,220,220);
p.frameBounds = [rect];


(lib.object_23_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4TYTQqEqEABuPQgBuOKEqFQKFqEOOABQOPgBKEKEQKEKFAAOOQAAOPqEKEQqEKEuPAAQuOAAqFqEg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-220,440,440);
p.frameBounds = [rect];


(lib.object_22_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AteYTMAOSgxjIKIAAMACjAyhg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86.3,-161.7,172.7,323.5);
p.frameBounds = [rect];


(lib.object_22_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIMJQlDlBABnIQgBnGFDlCQFClCHGAAQHIAAFBFCQFCFCAAHGQAAHIlCFBQlBFCnIAAQnGAAlClCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,220,220);
p.frameBounds = [rect];


(lib.object_22_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Az3T4QoPoPgBrpQABroIPoPQIPoPLogBQLpABIPIPQIPIPABLoQgBLpoPIPQoPIPrpABQrogBoPoPg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,360,360);
p.frameBounds = [rect];


(lib.object_21_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArBLDQkmklAAmeQAAmdEmklQElkkGcAAQGeAAElEkQElElAAGdQAAGeklElQklEkmeAAQmcAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_20_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Az3T4QoPoPgBrpQABroIPoPQIPoQLoAAQLpAAIPIQQIQIPAALoQAALpoQIPQoPIPrpABQrogBoPoPg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,360,360);
p.frameBounds = [rect];


(lib.object_20_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EglfAdrMAAAg7VMBK/AAAMAAAA7Vg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-240,-190,480,380);
p.frameBounds = [rect];


(lib.object_19_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqfKgQkVkXgBmJQABmIEVkXQEXkVGIgBQGJABEWEVQEXEXAAGIQAAGJkXEXQkWEVmJABQmIgBkXkVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_19_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AlgFhQiTiTAAjOQAAjOCTiSQCTiTDNAAQDPAACSCTQCTCSAADOQAADOiTCTQiSCTjPAAQjNAAiTiTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.object_19_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLCQkkklAAmdQAAmdEkklQElklGdABQGegBElElQEkElAAGdQAAGdkkElQklEmmegBQmdABklkmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_18_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A+dSvMAAAgldMA87AAAMAAAAldg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-195,-120,390,240);
p.frameBounds = [rect];


(lib.object_18_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqfKfQkVkWgBmJQABmIEVkXQEXkVGIgBQGJABEWEVQEXEXAAGIQAAGJkXEWQkWEXmJAAQmIAAkXkXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_17_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxqRrQnUnUgBqXQABqVHUnVQHVnUKVgBQKWABHVHUQHVHVAAKVQAAKXnVHUQnVHVqWAAQqVAAnVnVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-160,320,320);
p.frameBounds = [rect];


(lib.object_17_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EguFAc6MAAAg5zMBcLAAAMAAAA5zg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-295,-185,590,370);
p.frameBounds = [rect];


(lib.object_17_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuWOWQl8l8AAoaQAAoZF8l9QF+l8IYAAQIaAAF8F8QF9F9AAIZQAAIal9F8Ql8F9oaAAQoYAAl+l9g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260);
p.frameBounds = [rect];


(lib.object_16_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIMJQlClBAAnIQAAnGFClCQFClDHGABQHIgBFBFDQFCFCAAHGQAAHIlCFBQlBFCnIAAQnGAAlClCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,220,220);
p.frameBounds = [rect];


(lib.object_15_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuWOXQl8l9AAoaQAAoZF8l8QF9l9IZAAQIaAAF8F9QF9F8AAIZQAAIal9F9Ql8F8oaAAQoZAAl9l8g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260);
p.frameBounds = [rect];


(lib.object_14_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AoRISQjcjcABk2QgBk1DcjcQDcjcE1ABQE2gBDcDcQDcDcgBE1QABE2jcDcQjcDck2gBQk1ABjcjcg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-75,150,150);
p.frameBounds = [rect];


(lib.object_14_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApYJZQj4j6AAlfQAAleD4j5QD6j6FeABQFfgBD6D6QD4D5AAFeQAAFfj4D6Qj6D4lfAAQleAAj6j4g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect];


(lib.object_14_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A0+U+QotosAAsSQAAsRItotQIsotMSABQMTgBIsItQIsItABMRQgBMSosIsQosItsTAAQsSAAosotg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.object_13_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApYJZQj5j5ABlgQgBleD5j6QD5j4FfAAQFgAAD5D4QD4D6AAFeQAAFgj4D5Qj5D4lgAAQlfAAj5j4g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-85,-85,170,170);
p.frameBounds = [rect];


(lib.object_13_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqfKfQkVkWgBmJQABmJEVkWQEXkWGIAAQGKAAEVEWQEXEWAAGJQAAGJkXEWQkVEXmKAAQmIAAkXkXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190.1);
p.frameBounds = [rect];


(lib.object_12_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF1AAEHEIQEHEHABF0QgBF1kHEHQkHEHl1ABQl0gBkHkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_11_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQkkklAAmeQAAmdEkklQElkkGdAAQGeAAElEkQEkElAAGdQAAGekkElQklEkmeAAQmdAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_11_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A1hViQo8o6AAsoQAAsnI8o6QI6o8MnAAQMoAAI6I8QI8I6AAMnQAAMoo8I6Qo6I8soAAQsnAAo6o8g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-195,-195,390,390);
p.frameBounds = [rect];


(lib.object_11_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A2EWGQpLpKABs8QgBs7JLpJQJJpLM7ABQM8gBJKJLQJJJJAAM7QAAM8pJJKQpKJJs8AAQs7AApJpJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.object_10_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvdPeQmZmagBpEQABpDGZmaQGamZJDgBQJEABGaGZQGZGaABJDQgBJEmZGaQmaGZpEABQpDgBmamZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.object_10_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A1MWGMAeFgzxIMUGfMgb+A04g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135.7,-190,271.5,380.2);
p.frameBounds = [rect];


(lib.object_10_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqfKfQkVkWgBmJQABmIEVkXQEXkVGIgBQGJABEWEVQEXEXAAGIQAAGJkXEWQkWEXmJAAQmIAAkXkXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ArCLDQklklABmeQgBmdElklQElklGdABQGegBElElQEkElAAGdQAAGekkElQklEkmeAAQmdAAklkkg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-100,200,200);
p.frameBounds = [rect];


(lib.object_9_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3MXMQpmpnAAtlQAAtkJmpoQJopmNkAAQNlAAJnJmQJnJoAANkQAANlpnJnQpnJntlAAQtkAApopng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,420);
p.frameBounds = [rect];


(lib.object_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxrRrQnTnVgBqWQABqVHTnWQHWnTKVgBQKWABHVHTQHUHWABKVQgBKWnUHVQnVHUqWABQqVgBnWnUg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-160,320,320);
p.frameBounds = [rect];


(lib.object_8_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4TYTQqEqEABuPQgBuOKEqFQKFqEOOABQOPgBKEKEQKEKFAAOOQAAOPqEKEQqEKEuPAAQuOAAqFqEg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-220,440,440);
p.frameBounds = [rect];


(lib.object_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap8J8QkGkHgBl1QABlzEGkIQEIkIF0AAQF0AAEIEIQEHEIABFzQgBF1kHEHQkIEIl0AAQl0AAkIkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqfKfQkVkWgBmJQABmIEVkXQEXkVGIgBQGJABEWEVQEXEXAAGIQAAGJkXEWQkWEXmJAAQmIAAkXkXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AvdPeQmZmagBpEQABpDGZmaQGamZJDgBQJEABGaGZQGZGaABJDQgBJEmZGaQmaGZpEABQpDgBmamZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect];


(lib.object_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap8J8QkGkIgBl0QABl0EGkIQEIkGF0gBQF0ABEIEGQEHEIABF0QgBF0kHEIQkIEHl0ABQl0gBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AxqRrQnVnUAAqXQAAqWHVnUQHUnVKWAAQKXAAHUHVQHVHUAAKWQAAKXnVHUQnUHVqXAAQqWAAnUnVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160,-160,320,320);
p.frameBounds = [rect];


(lib.object_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao1I1QjpjqgBlLQABlJDpjsQDrjpFKgBQFLABDqDpQDrDsAAFJQAAFLjrDqQjqDrlLAAQlKAAjrjrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ao0I1QjrjqAAlLQAAlKDrjrQDqjpFKgBQFLABDqDpQDrDrAAFKQAAFLjrDqQjqDrlLAAQlKAAjqjrg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.object_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AsIMJQlDlCABnHQgBnGFDlCQFClCHGAAQHHAAFCFCQFCFCAAHGQAAHHlCFCQlCFCnHAAQnGAAlClCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,220,220);
p.frameBounds = [rect];


(lib.object_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AtyNzQlulugBoFQABoEFuluQFuluIEgBQIFABFuFuQFvFuAAIEQAAIFlvFuQluFuoFABQoEgBlulug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125,-125,250,250);
p.frameBounds = [rect];


(lib.object_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQEIkHFzgBQF0ABEIEHQEIEIAAFzQAAF0kIEIQkIEIl0AAQlzAAkIkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqeKfQkXkXAAmIQAAmIEXkXQEXkVGHgBQGJABEXEVQEVEXABGIQgBGIkVEXQkXEXmJAAQmHAAkXkXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqeKfQkWkXAAmIQAAmIEWkXQEWkVGIgBQGJABEWEVQEXEXgBGIQABGIkXEXQkWEXmJAAQmIAAkWkXg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.object_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF1AAEHEIQEIEHAAF0QAAF1kIEHQkHEIl1AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkHQEIkJFzAAQF0AAEIEJQEIEHAAFzQAAF0kIEIQkIEHl0AAQlzAAkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.nose = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.nose_img();
	this.instance.setTransform(-17,-17,0.224,0.224);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-17,-17,34,34);
p.frameBounds = [rect];


(lib.lower_shadow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.lower_shadow_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.krishka_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.krishka1_img();
	this.instance.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_1 = new lib.krishka2_img();
	this.instance_1.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_2 = new lib.krishka3_img();
	this.instance_2.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_3 = new lib.krishka4_img();
	this.instance_3.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_4 = new lib.krishka5_img();
	this.instance_4.setTransform(-143.1,-216.1,1.081,1.081);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-143.1,-216.1,286.4,432.3);
p.frameBounds = [rect, rect, rect, rect, rect, null];


(lib.krahmal_inv = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.krahmal_inv_img();
	this.instance.setTransform(-76.5,-76.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76.5,-76.5,153,153);
p.frameBounds = [rect];


(lib.krahmal = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.krahmal_img();
	this.instance.setTransform(-64,-61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64,-61.5,128,123);
p.frameBounds = [rect];


(lib.kley2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.kley2_img();
	this.instance.setTransform(-38.5,-34.9,0.376,0.376);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-38.5,-34.9,77,69.9);
p.frameBounds = [rect];


(lib.karton_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.karton_6_img();
	this.instance.setTransform(-91,-115);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91,-115,182,230);
p.frameBounds = [rect];


(lib.karton_5_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.karton_5_2_img();
	this.instance.setTransform(-84,-69.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-84,-69.5,168,139);
p.frameBounds = [rect];


(lib.karton_5_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.karton_5_1_img();
	this.instance.setTransform(-134,-120.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-134,-120.5,268,241);
p.frameBounds = [rect];


(lib.karton_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.karton_4_img();
	this.instance.setTransform(-134,-134.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-134,-134.5,268,269);
p.frameBounds = [rect];


(lib.karton_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.karton_3_1_img();
	this.instance.setTransform(-205,-137);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-137,410,274);
p.frameBounds = [rect];


(lib.karton_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.karton_3_img();
	this.instance.setTransform(-205,-137);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-137,410,274);
p.frameBounds = [rect];


(lib.karton_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.karton_2_img();
	this.instance.setTransform(-205,-137);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-137,410,274);
p.frameBounds = [rect];


(lib.karton_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.karton_1_img();
	this.instance.setTransform(-205,-137);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-205,-137,410,274);
p.frameBounds = [rect];


(lib.kapla1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.kapla1_img();
	this.instance.setTransform(-7,-13.6,0.28,0.28);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-7,-13.6,14,27.2);
p.frameBounds = [rect];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,220,30);
p.frameBounds = [rect];


(lib.indicator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.indicator_1_img();
	this.instance.setTransform(-140,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-40,280,80);
p.frameBounds = [rect];


(lib.hint_filter_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_filter_arrow_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.hint_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_2_img();
	this.instance.setTransform(-33,-51.1,0.825,0.825);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-51.1,66,102.3);
p.frameBounds = [rect];


(lib.hint_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_1_img();
	this.instance.setTransform(-110,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-80,220,160);
p.frameBounds = [rect];


(lib.gnom_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 3
	this.instance = new lib.gnom_front_img();
	this.instance.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 5
	this.instance_1 = new lib.gnom_accessory5_img();
	this.instance_1.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.gnom_hat2_img();
	this.instance_2.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 4
	this.instance_3 = new lib.gnom_beard1_img();
	this.instance_3.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.gnom_body_img();
	this.instance_4.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-151,-198.5,302,397);
p.frameBounds = [rect];


(lib.gnom_hat_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gnom_hat1_img();
	this.instance.setTransform(-151,-198.5);

	this.instance_1 = new lib.gnom_hat2_img();
	this.instance_1.setTransform(-151,-198.5);

	this.instance_2 = new lib.gnom_hat3_img();
	this.instance_2.setTransform(-151,-198.5);

	this.instance_3 = new lib.gnom_hat4_img();
	this.instance_3.setTransform(-151,-198.5);

	this.instance_4 = new lib.gnom_hat5_img();
	this.instance_4.setTransform(-151,-198.5);

	this.instance_5 = new lib.gnom_hat6_img();
	this.instance_5.setTransform(-151,-198.5);

	this.instance_6 = new lib.gnom_hat7_img();
	this.instance_6.setTransform(-151,-198.5);

	this.instance_7 = new lib.gnom_hat8_img();
	this.instance_7.setTransform(-151,-198.5);

	this.instance_8 = new lib.gnom_hat9_img();
	this.instance_8.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-151,-198.5,302,397);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, null];


(lib.gnom_beard_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gnom_beard1_img();
	this.instance.setTransform(-151,-198.5);

	this.instance_1 = new lib.gnom_beard2_img();
	this.instance_1.setTransform(-151,-198.5);

	this.instance_2 = new lib.gnom_beard3_img();
	this.instance_2.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-151,-198.5,302,397);
p.frameBounds = [rect, rect, rect, null];


(lib.gnom_accessory_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gnom_accessory1_img();
	this.instance.setTransform(-151,-198.5);

	this.instance_1 = new lib.gnom_accessory2_img();
	this.instance_1.setTransform(-151,-198.5);

	this.instance_2 = new lib.gnom_accessory3_img();
	this.instance_2.setTransform(-151,-198.5);

	this.instance_3 = new lib.gnom_accessory4_img();
	this.instance_3.setTransform(-151,-198.5);

	this.instance_4 = new lib.gnom_accessory5_img();
	this.instance_4.setTransform(-151,-198.5);

	this.instance_5 = new lib.gnom_accessory6_img();
	this.instance_5.setTransform(-151,-198.5);

	this.instance_6 = new lib.gnom_accessory7_img();
	this.instance_6.setTransform(-151,-198.5);

	this.instance_7 = new lib.gnom_accessory8_img();
	this.instance_7.setTransform(-151,-198.5);

	this.instance_8 = new lib.gnom_accessory9_img();
	this.instance_8.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-151,-198.5,302,397);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, null];


(lib.glue2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glue2_img();
	this.instance.setTransform(-64,-128);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64,-128,128,256);
p.frameBounds = [rect];


(lib.glue1_inv = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glue1_inv_img();
	this.instance.setTransform(-41,-78.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41,-78.5,82,157);
p.frameBounds = [rect];


(lib.glazur3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur3_img();
	this.instance.setTransform(-150,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.glazur2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur2_img();
	this.instance.setTransform(-150,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.glaze_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur11_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur10_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur9_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur8_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur7_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur6_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur5_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur4_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur3_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur2_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.glaze_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glazur1_img();
	this.instance.setTransform(-56,-56,0.373,0.373);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("Ap4IpIFwtUIJClbIE3BOIAIGLIjmGKIukGqg");
	this.shape.setTransform(-2.8,1.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.1,-63.3,126.8,129.5);
p.frameBounds = [rect];


(lib.girl_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.girl_img();
	this.instance.setTransform(-207,-327,0.66,0.66);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-207,-327,395.2,700);
p.frameBounds = [rect];


(lib.frame_location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.frame_location_img();
	this.instance.setTransform(-80,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-95,160,190);
p.frameBounds = [rect];


(lib.forma = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.forma_img();
	this.instance.setTransform(-68.5,-89.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68.5,-89.5,137,179);
p.frameBounds = [rect];


(lib.flour1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.flour1_img();
	this.instance.setTransform(-100,-55);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-55,200,110);
p.frameBounds = [rect];


(lib.flour = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.flour_img();
	this.instance.setTransform(-63.7,-70.8,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-63.7,-70.8,127.5,141.8);
p.frameBounds = [rect];


(lib.flame = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.flame1_img();

	this.instance_1 = new lib.flame2_img();

	this.instance_2 = new lib.flame3_img();

	this.instance_3 = new lib.flame4_img();

	this.instance_4 = new lib.flame5_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},3).to({state:[{t:this.instance_2}]},3).to({state:[{t:this.instance_3}]},3).to({state:[{t:this.instance_4}]},3).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,43,67);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_body_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_open_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_body_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_exit_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_bg_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_bg_img();
	this.instance.setTransform(-190,-130);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-130,380,260);
p.frameBounds = [rect];


(lib.eggs = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.eggs_img();
	this.instance.setTransform(-66.9,-64.5,0.669,0.669);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-66.9,-64.5,133.9,129.1);
p.frameBounds = [rect];


(lib.egg = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.egg_img();
	this.instance.setTransform(-50,-67.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-67.5,100,135);
p.frameBounds = [rect];


(lib.dec_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.dec_img();
	this.instance.setTransform(-800,-1,0.712,0.712);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-800,-1,1600,85.5);
p.frameBounds = [rect];


(lib.cu_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_12_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_11_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_10_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_9_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_8_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_7_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_6_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_5_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_4_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_3_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_2_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_1_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cu_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_0_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cookie_uzor_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cookie_uzor_0_img();
	this.instance.setTransform(-162.5,-200);

	this.instance_1 = new lib.cookie_uzor_1_img();
	this.instance_1.setTransform(-162.5,-200);

	this.instance_2 = new lib.cookie_uzor_2_img();
	this.instance_2.setTransform(-162.5,-200);

	this.instance_3 = new lib.cookie_uzor_3_img();
	this.instance_3.setTransform(-162.5,-200);

	this.instance_4 = new lib.cookie_uzor_4_img();
	this.instance_4.setTransform(-162.5,-200);

	this.instance_5 = new lib.cookie_uzor_5_img();
	this.instance_5.setTransform(-162.5,-200);

	this.instance_6 = new lib.cookie_uzor_6_img();
	this.instance_6.setTransform(-162.5,-200);

	this.instance_7 = new lib.cookie_uzor_7_img();
	this.instance_7.setTransform(-162.5,-200);

	this.instance_8 = new lib.cookie_uzor_8_img();
	this.instance_8.setTransform(-162.5,-200);

	this.instance_9 = new lib.cookie_uzor_9_img();
	this.instance_9.setTransform(-162.5,-200);

	this.instance_10 = new lib.cookie_uzor_10_img();
	this.instance_10.setTransform(-162.5,-200);

	this.instance_11 = new lib.cookie_uzor_11_img();
	this.instance_11.setTransform(-162.5,-200);

	this.instance_12 = new lib.cookie_uzor_12_img();
	this.instance_12.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, null];


(lib.cookie_uzor_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_uzor_0_img();
	this.instance.setTransform(-125.5,-154.3,0.773,0.773);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.5,-154.3,251.2,309.2);
p.frameBounds = [rect];


(lib.cookie_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// star
	this.instance = new lib.star3_img();
	this.instance.setTransform(-40.3,-234.8,0.874,0.874);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 3
	this.instance_1 = new lib.cookie_decor_2_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 4
	this.instance_2 = new lib.cookie_uzor_11_img();
	this.instance_2.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 2
	this.instance_3 = new lib.cookie_glazur_4_img();
	this.instance_3.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.cookie_base_img();
	this.instance_4.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-234.8,325,434.9);
p.frameBounds = [rect];


(lib.cookie_glazur_contur = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_glazur_contur_img();
	this.instance.setTransform(-125.5,-154.3,0.773,0.773);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.5,-154.3,251.2,309.2);
p.frameBounds = [rect];


(lib.cookie_glazur_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cookie_glazur_1_img();
	this.instance.setTransform(-162.5,-200);

	this.instance_1 = new lib.cookie_glazur_2_img();
	this.instance_1.setTransform(-162.5,-200);

	this.instance_2 = new lib.cookie_glazur_0_img();
	this.instance_2.setTransform(-162.5,-200);

	this.instance_3 = new lib.cookie_glazur_4_img();
	this.instance_3.setTransform(-162.5,-200);

	this.instance_4 = new lib.cookie_glazur_5_img();
	this.instance_4.setTransform(-162.5,-200);

	this.instance_5 = new lib.cookie_glazur_6_img();
	this.instance_5.setTransform(-162.5,-200);

	this.instance_6 = new lib.cookie_glazur_7_img();
	this.instance_6.setTransform(-162.5,-200);

	this.instance_7 = new lib.cookie_glazur_8_img();
	this.instance_7.setTransform(-162.5,-200);

	this.instance_8 = new lib.cookie_glazur_9_img();
	this.instance_8.setTransform(-162.5,-200);

	this.instance_9 = new lib.cookie_glazur_10_img();
	this.instance_9.setTransform(-162.5,-200);

	this.instance_10 = new lib.cookie_glazur_11_img();
	this.instance_10.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, null];


(lib.cookie_glazur_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_glazur_0_img();
	this.instance.setTransform(-125.5,-154.3,0.773,0.773);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.5,-154.3,251.2,309.2);
p.frameBounds = [rect];


(lib.cookie_decor_0_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_0_2_img();
	this.instance.setTransform(-125.5,-154.3,0.773,0.773);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.5,-154.3,251.2,309.2);
p.frameBounds = [rect];


(lib.cookie_decor_0_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_0_1_img();
	this.instance.setTransform(-125.5,-154.3,0.773,0.773);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.5,-154.3,251.2,309.2);
p.frameBounds = [rect];


(lib.cookie_decor_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cookie_decor_0_2_img();
	this.instance.setTransform(-162.5,-200);

	this.instance_1 = new lib.cookie_decor_0_1_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cookie_base0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cookie_base0_img();
	this.instance.setTransform(-124.5,-153);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.5,-153,249,306);
p.frameBounds = [rect];


(lib.cookie_base = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_base_img();
	this.instance.setTransform(-125.5,-154.3,0.773,0.773);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-125.5,-154.3,251.2,309.2);
p.frameBounds = [rect];


(lib.cook1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cook1_img();
	this.instance.setTransform(-135,-135,0.912,0.912);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135,-135,270,270);
p.frameBounds = [rect];


(lib.color4_inv = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.color4_inv_img();
	this.instance.setTransform(-21.5,-62,0.614,0.614);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-21.5,-62,43,124.1);
p.frameBounds = [rect];


(lib.checkpoint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AmOPnIAA/NIMdAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-100,80,200);
p.frameBounds = [rect];


(lib.cd_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_8_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cd_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_7_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cd_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_6_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cd_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_5_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cd_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_4_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cd_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_3_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cd_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_2_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cd_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_1_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.cookie_base_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cd_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.cookie_decor_0_2_img();
	this.instance.setTransform(-162.5,-200);

	this.instance_1 = new lib.cookie_decor_0_1_img();
	this.instance_1.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_2 = new lib.cookie_base_img();
	this.instance_2.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect];


(lib.cap_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gh9_img();
	this.instance.setTransform(-42.5,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJXIAAyuIODAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,90,120);
p.frameBounds = [rect];


(lib.cap_8_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gh8_img();
	this.instance.setTransform(-42.5,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJXIAAyuIODAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,90,120);
p.frameBounds = [rect];


(lib.cap_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gh7_img();
	this.instance.setTransform(-42.5,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJXIAAyuIODAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,90,120);
p.frameBounds = [rect];


(lib.cap_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gh6_img();
	this.instance.setTransform(-42.5,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJXIAAyuIODAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,90,120);
p.frameBounds = [rect];


(lib.cap_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gh5_img();
	this.instance.setTransform(-42.5,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJXIAAyuIODAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,90,120);
p.frameBounds = [rect];


(lib.cap_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gh4_img();
	this.instance.setTransform(-42.5,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJXIAAyuIODAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,90,120);
p.frameBounds = [rect];


(lib.cap_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gh3_img();
	this.instance.setTransform(-42.5,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJXIAAyuIODAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,90,120);
p.frameBounds = [rect];


(lib.cap_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gh2_img();
	this.instance.setTransform(-43,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJXIAAyuIODAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,90,120);
p.frameBounds = [rect];


(lib.cap_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gh1_img();
	this.instance.setTransform(-43,-56.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBJXIAAyuIODAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-60,90,120);
p.frameBounds = [rect];


(lib.butter3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.butter3_img();
	this.instance.setTransform(-112.5,-24.5,0.424,0.424);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.5,-24.5,225.1,49.2);
p.frameBounds = [rect];


(lib.butter2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.butter2_img();
	this.instance.setTransform(-58,-33);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-58,-33,116,66);
p.frameBounds = [rect];


(lib.butter1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.butter1_img();
	this.instance.setTransform(-101.4,-32,0.593,0.593);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-101.4,-32,202.8,64.1);
p.frameBounds = [rect];


(lib.bu_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_uzor6_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bu_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_uzor5_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bu_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_uzor4_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bu_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_uzor3_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bu_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_uzor2_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bu_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_uzor1_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bu_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_uzor0_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.broken_egg2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.broken_egg2_img();
	this.instance.setTransform(-100,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-60,200,120);
p.frameBounds = [rect];


(lib.broken_egg1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.broken_egg1_img();
	this.instance.setTransform(-100,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-56,200,112);
p.frameBounds = [rect];


(lib.body_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_en_img();
	this.instance.setTransform(-185,-110);

	this.instance_1 = new lib.title_ru_img();
	this.instance_1.setTransform(-185,-110);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-110,370,220);
p.frameBounds = [rect, rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-90,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-60,180,120);
p.frameBounds = [rect];


(lib.body_nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.blick = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blick1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.blesk1_inv = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.blesk1_inv_img();
	this.instance.setTransform(-80.5,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80.5,-80,161,160);
p.frameBounds = [rect];


(lib.bk_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.krishka5_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bk_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.krishka4_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bk_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.krishka3_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bk_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.krishka2_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bk_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.krishka1_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.beard_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gb3_img();
	this.instance.setTransform(-57,-110.5,0.594,0.594);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqvF9IK56UQEnNqF/NkIihNMIwRAVg");
	this.shape.setTransform(0.9,-12.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.9,-143.2,137.8,261);
p.frameBounds = [rect];


(lib.beard_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gb2_img();
	this.instance.setTransform(-53.7,-110.5,0.594,0.594);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqvF9IK56UQEnNqF/NkIihNMIwRAVg");
	this.shape.setTransform(0.9,-12.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.9,-143.2,137.8,261);
p.frameBounds = [rect];


(lib.beard_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.gb1_img();
	this.instance.setTransform(-60,-110.8,0.594,0.594);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AqvF9IK56UQEnNqF/NkIihNMIwRAVg");
	this.shape.setTransform(0.9,-12.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67.9,-143.2,137.8,261);
p.frameBounds = [rect];


(lib.beard = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.beard_img();
	this.instance.setTransform(-64,-68.2,0.427,0.427);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-64,-68.2,128,136.6);
p.frameBounds = [rect];


(lib.bd_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_decor3_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bd_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_decor2_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bd_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_decor1_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka_img();
	this.instance_1.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.bankav_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bankav_4_img();
	this.instance.setTransform(-96.5,-145.7,0.729,0.729);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.bankav_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bankav_3_img();
	this.instance.setTransform(-96.5,-145.7,0.729,0.729);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.bankav_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bankav_2_img();
	this.instance.setTransform(-96.5,-145.7,0.729,0.729);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.bankav_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bankav_1_img();
	this.instance.setTransform(-96.5,-145.7,0.729,0.729);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.banka3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banka3_img();
	this.instance.setTransform(-96.5,-145.7,0.729,0.729);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.banka2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.banka2_img();
	this.instance.setTransform(-96.5,-145.7,0.729,0.729);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.banka0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.banka_img();
	this.instance.setTransform(-96.5,-145.7,0.729,0.729);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.banka_uzor0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.banka_uzor0_img();
	this.instance.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.banka_uzor_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banka_uzor0_img();
	this.instance.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_1 = new lib.banka_uzor1_img();
	this.instance_1.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_2 = new lib.banka_uzor2_img();
	this.instance_2.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_3 = new lib.banka_uzor3_img();
	this.instance_3.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_4 = new lib.banka_uzor4_img();
	this.instance_4.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_5 = new lib.banka_uzor5_img();
	this.instance_5.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_6 = new lib.banka_uzor6_img();
	this.instance_6.setTransform(-143.1,-216.1,1.081,1.081);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-143.1,-216.1,286.4,432.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, null];


(lib.banka_decor0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.banka_decor0_img();
	this.instance.setTransform(-96.5,-145.7,0.729,0.729);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.banka_decor_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banka_decor0_img();
	this.instance.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_1 = new lib.banka_decor1_img();
	this.instance_1.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_2 = new lib.banka_decor2_img();
	this.instance_2.setTransform(-143.1,-216.1,1.081,1.081);

	this.instance_3 = new lib.banka_decor3_img();
	this.instance_3.setTransform(-143.1,-216.1,1.081,1.081);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-143.1,-216.1,286.4,432.3);
p.frameBounds = [rect, rect, rect, rect, null];


(lib.b1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.b1_img();
	this.instance.setTransform(-100,-92.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-92.5,200,185);
p.frameBounds = [rect];


(lib.animation_for_pointer_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.animation_for_pointer_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.accessory_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ga9_img();
	this.instance.setTransform(-30.2,-40.7,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOHzIAAvmIMdAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect];


(lib.accessory_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ga8_img();
	this.instance.setTransform(-36,-36.6,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBHBIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.accessory_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ga7_img();
	this.instance.setTransform(-31.5,-32.5,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOGPIAAseIMdAAIAAMeg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.accessory_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ga6_img();
	this.instance.setTransform(-32.5,-40.4,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOH0IAAvmIMdAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect];


(lib.accessory_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ga5_img();
	this.instance.setTransform(-28.3,-51.2,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOJXIAAytIMdAAIAAStg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-60,80,120);
p.frameBounds = [rect];


(lib.accessory_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ga4_img();
	this.instance.setTransform(-31.8,-41.4,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOHzIAAvmIMdAAIAAPmg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-50,80,100);
p.frameBounds = [rect];


(lib.accessory_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ga3_img();
	this.instance.setTransform(-16.5,-51.3,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AkqJYIAAyuIJVAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-60,60,120);
p.frameBounds = [rect];


(lib.accessory_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ga2_img();
	this.instance.setTransform(-30.2,-34.4,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmOHBIAAuCIMdAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-45,80,90);
p.frameBounds = [rect];


(lib.accessory_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.ga1_img();
	this.instance.setTransform(-43,-55.7,0.637,0.637);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnzJYIAAyuIPnAAIAASug");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-60,100,120);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_4_img();
	this.instance.setTransform(-300,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.curtain_3_img();
	this.instance_1.setTransform(-300,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.curtain_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(600,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.Snowflake = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.snowflake_1_img();
	this.instance.setTransform(-30,-30,0.667,0.667);

	this.instance_1 = new lib.snowflake_2_img();
	this.instance_1.setTransform(-30,-30,0.667,0.667);

	this.instance_2 = new lib.snowflake_3_img();
	this.instance_2.setTransform(-30,-30,0.667,0.667);

	this.instance_3 = new lib.snowflake_4_img();
	this.instance_3.setTransform(-30,-30,0.667,0.667);

	this.instance_4 = new lib.snowflake_5_img();
	this.instance_4.setTransform(-30,-30,0.667,0.667);

	this.instance_5 = new lib.snowflake_6_img();
	this.instance_5.setTransform(-30,-30);

	this.instance_6 = new lib.snowflake_7_img();
	this.instance_6.setTransform(-30,-30);

	this.instance_7 = new lib.snowflake_8_img();
	this.instance_7.setTransform(-30,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect];


(lib.snowfall_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// viewer
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Eg+fAu4MAAAhdvMB8/AAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,800,600);
p.frameBounds = [rect];


(lib.radio_button_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.radio_button_0_img();
	this.instance.setTransform(-20,-20,0.222,0.222);

	this.instance_1 = new lib.radio_button_1_img();
	this.instance_1.setTransform(-20,-20,0.222,0.222);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.ParticleGravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gravity_explosion_img();
	this.instance.setTransform(-18,-18,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_2_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.snow_logo_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.snow_logo_img();
	this.instance.setTransform(-145,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-145,-45,290,90);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// bg
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-30,-30,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect, null];


(lib.play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.photo_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_2_img();
	this.instance.setTransform(-25,-25,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.photo_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_1_img();
	this.instance.setTransform(-30,-30,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect];


(lib.photo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_large_buttons_ny_img();
	this.instance.setTransform(-80,-80,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.more_games_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_19_img();
	this.instance.setTransform(-0.4,-0.2,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.4,-0.2,8.1,8);
p.frameBounds = [rect];


(lib.more_games_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_18_img();
	this.instance.setTransform(0,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.1,16.6,27.4);
p.frameBounds = [rect];


(lib.more_games_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_17_img();
	this.instance.setTransform(-0.1,-0.1,0.24,0.24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,-0.1,23.8,24);
p.frameBounds = [rect];


(lib.more_games_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,50);
p.frameBounds = [rect];


(lib.more_games_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_16_img();
	this.instance.setTransform(2.7,-7.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.7,-7.5,41.1,43.2);
p.frameBounds = [rect];


(lib.more_games_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_6_img();
	this.instance.setTransform(-69.8,-64.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.8,-64.1,139.7,128.2);
p.frameBounds = [rect];


(lib.more_games_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_15_img();
	this.instance.setTransform(0,0,0.822,0.822);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,82.2,60);
p.frameBounds = [rect];


(lib.more_games_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_14_img();
	this.instance.setTransform(0.3,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.3,0.1,49.7,67.7);
p.frameBounds = [rect];


(lib.more_games_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_13_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,7.2,7.9);
p.frameBounds = [rect];


(lib.more_games_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_10_img();
	this.instance.setTransform(0,1.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,1.5,133.9,135.4);
p.frameBounds = [rect];


(lib.more_games_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_9_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,133.9,114.5);
p.frameBounds = [rect];


(lib.more_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_8_img();
	this.instance.setTransform(-0.1,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,0,134.7,95.1);
p.frameBounds = [rect];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_7_img();
	this.instance.setTransform(-0.3,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.3,0,134.7,123.1);
p.frameBounds = [rect];


(lib.logotype_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logotype_img();
	this.instance.setTransform(-170,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4CGPQihABAAigIAAnfQAAigChABMAwFAAAQChgBAACgIAAHfQAACgihgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-40,340,80);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-110,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("At5GPQhWABg+g+Qg9g9AAhYIAAl5QAAhYA9g9QA+g+BWABIbzAAQBWgBA+A+QA9A9AABYIAAF5QAABYg9A9Qg+A+hWgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect];


(lib.instruction_1_mc_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.full_screen_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-60,-60,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_small_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_small_buttons_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_large_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_large_buttons_ny_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.beam_light_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0.024,0.494,0.984],-75.1,0,74.9,0).s().p("EgLsAnEMAAAhOHIXZAAMAAABOHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.banner_play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.again_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.redirect_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_redirect_mc();
	this.instance.setTransform(0,210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(220));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAdedIgdgkIgcAkI9OAAMAAAg85MA7VAAAMAAAA85g");
	mask.setTransform(0,5);

	// image_1
	this.instance_1 = new lib.redirect_4_mc();

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39).to({alpha:0.012},15).to({_off:true},1).wait(149).to({_off:false,scaleX:0.5,scaleY:0.5,x:95,y:95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(1));

	// image_2
	this.instance_2 = new lib.redirect_5_mc();
	this.instance_2._off = true;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).wait(55).to({alpha:0.012},15).to({_off:true},1).wait(39).to({_off:false,scaleX:0.5,scaleY:0.5,x:-95,y:-95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(56));

	// image_1
	this.instance_3 = new lib.redirect_4_mc();
	this.instance_3._off = true;

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(94).to({_off:false},0).wait(70).to({_off:true},1).wait(55));

	// bg
	this.instance_4 = new lib.redirect_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(220));

	// hit
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EggyAlgMAAAhK/MBBlAAAMAAABK/g");
	this.shape.setTransform(0,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(220));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,480.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_13_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.25,scaleY:1.25,x:-10},5).to({x:10},10).to({scaleX:1,scaleY:1,x:0},5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-50.3,-63,100.8,126), new cjs.Rectangle(-54.5,-66,105.6,132), new cjs.Rectangle(-58.8,-69,110.4,138), new cjs.Rectangle(-63.2,-72,115.2,144), new cjs.Rectangle(-67.5,-75,120,150), new cjs.Rectangle(-65.4,-75,120,150), new cjs.Rectangle(-63.4,-75,120,150), new cjs.Rectangle(-61.4,-75,120,150), new cjs.Rectangle(-59.5,-75,120,150), new cjs.Rectangle(-57.5,-75,120,150), new cjs.Rectangle(-55.5,-75,120,150), new cjs.Rectangle(-53.5,-75,120,150), new cjs.Rectangle(-51.5,-75,120,150), new cjs.Rectangle(-49.5,-75,120,150), new cjs.Rectangle(-47.5,-75,120,150), new cjs.Rectangle(-47.2,-72,115.2,144), new cjs.Rectangle(-47,-69,110.4,138), new cjs.Rectangle(-46.7,-66,105.6,132), new cjs.Rectangle(-46.4,-63,100.8,126), rect=new cjs.Rectangle(-46,-60,96,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.preloader_16_mc();
	this.instance.setTransform(8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_15_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_14_mc();
	this.instance.setTransform(0,0.1,0.462,0.462,0,0,0,0,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("AntHuQjOjNAAkhQAAkgDOjOQAygyA5gmQCph1DZAAQDaAACqB1QA4AmAzAyQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQBChBBHgxQDbiWEXAAQEYAADbCWQBIAxBBBBQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// decor
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(130,32,0.4,0.4);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(130,-2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(100));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAVCVIgVgYIgUAYIxtAAQg7gBgqgrQgrgqgCg8IAAgFQACg8ArgqQAqgrA7gCIRtAAIAUAaIAVgaIRtAAQA7ACArArQAqAqACA8IAAAFQgCA8gqAqQgrArg7ABg");
	mask.setTransform(130,15);

	// shadow
	this.instance_2 = new lib.preloader_10_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// animation
	this.instance_3 = new lib.preloader_7_mc();
	this.instance_3.setTransform(0,0,0.003,1);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1},99).wait(1));

	// bg
	this.instance_4 = new lib.preloader_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// shadow
	this.instance_5 = new lib.preloader_11_mc();
	this.instance_5.setTransform(-20,-20);
	this.instance_5.alpha = 0.102;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,70);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-525,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-455,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-385,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-315,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-245,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-105.5,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-175,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(525,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(455,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(385,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(315,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(245,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(175,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(105,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(35,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(-35,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-555,-23,1110,46.1);
p.frameBounds = [rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-560,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-490,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-420,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-350,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-280,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-210,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-140,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(-70,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(560,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(490,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(420,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(350,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(280,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(210,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(140,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(70,0);

	this.instance_16 = new lib.preloader_2_mc();
	this.instance_16.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-590,-23,1180,46.1);
p.frameBounds = [rect];


(lib.preloader_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_4_mc();
	this.instance.setTransform(400,50);
	this.instance.alpha = 0.199;

	this.instance_1 = new lib.preloader_4_mc();
	this.instance_1.setTransform(400,550);
	this.instance_1.alpha = 0.199;

	this.instance_2 = new lib.preloader_3_mc();
	this.instance_2.setTransform(400,500);
	this.instance_2.alpha = 0.148;

	this.instance_3 = new lib.preloader_3_mc();
	this.instance_3.setTransform(400,100);
	this.instance_3.alpha = 0.148;

	this.instance_4 = new lib.preloader_4_mc();
	this.instance_4.setTransform(400,450);
	this.instance_4.alpha = 0.102;

	this.instance_5 = new lib.preloader_4_mc();
	this.instance_5.setTransform(400,150);
	this.instance_5.alpha = 0.102;

	this.instance_6 = new lib.preloader_3_mc();
	this.instance_6.setTransform(400,400);
	this.instance_6.alpha = 0.051;

	this.instance_7 = new lib.preloader_3_mc();
	this.instance_7.setTransform(400,200);
	this.instance_7.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_8 = new lib.preloader_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.topping_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cd_8();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.topping_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cd_7();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.topping_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cd_6();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.topping_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cd_5();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.topping_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cd_4();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.topping_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cd_3();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.topping_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cd_2();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.topping_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cd_1();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.topping_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cd_0();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.topping_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-110,370,220);
p.frameBounds = [rect];


(lib.title_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-19.5,200,40);
p.frameBounds = [rect];


(lib.title_filter_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_3_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_2_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.5,240,40);
p.frameBounds = [rect];


(lib.title_filter_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_1_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_0_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.star_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.spoon4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.shugar2();
	this.instance.setTransform(-8.9,-113.3,0.475,1,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.spoon_img();
	this.instance_1.setTransform(-40,-171);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.4,-171,81.5,342);
p.frameBounds = [rect];


(lib.spoon3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.b1();
	this.instance.setTransform(-1.7,-114.8,0.339,0.475);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.spoon_img();
	this.instance_1.setTransform(-40,-171);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-171,80,342);
p.frameBounds = [rect];


(lib.spoon2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.krahmal();
	this.instance.setTransform(3.9,-111.9,0.506,0.702);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.spoon_img();
	this.instance_1.setTransform(-40,-171);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-171,80,342);
p.frameBounds = [rect];


(lib.semicircular_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(28,-62,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-100,40,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-70,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.semicircular_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.scrissors2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// scrissor2.png
	this.instance = new lib.scrissor2();
	this.instance.setTransform(17.1,-32.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:15},9).to({rotation:0},10).wait(1));

	// scrissor1.png
	this.instance_1 = new lib.scrissor1();
	this.instance_1.setTransform(-7.6,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-44.2,x:10.4,y:-4},9).to({rotation:0,x:-7.6,y:0},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-124.8,-118.6,249.7,237.4);
p.frameBounds = [rect, new cjs.Rectangle(-124,-118,248.3,235.4), new cjs.Rectangle(-122.4,-116.6,246,231.6), new cjs.Rectangle(-119.9,-114.3,242.7,226.3), new cjs.Rectangle(-116.5,-116.2,238.4,224.1), new cjs.Rectangle(-112.2,-118.3,233.1,221.4), new cjs.Rectangle(-107.2,-120.1,227.2,217.7), new cjs.Rectangle(-101.3,-122,220,213.2), new cjs.Rectangle(-94.5,-123.9,211.9,208), new cjs.Rectangle(-156.3,-170.7,333.5,333.6), new cjs.Rectangle(-93.7,-123.9,211.1,207.2), new cjs.Rectangle(-100,-122.3,218.5,212.1), new cjs.Rectangle(-105.5,-120.7,225.1,216.4), new cjs.Rectangle(-110.2,-118.9,230.8,219.7), new cjs.Rectangle(-114.5,-117.2,236,222.8), new cjs.Rectangle(-117.9,-115.3,240.3,225), new cjs.Rectangle(-120.6,-114.9,243.8,227.9), new cjs.Rectangle(-122.7,-116.8,246.6,232.5), new cjs.Rectangle(-124.1,-118,248.5,235.6), new cjs.Rectangle(-124.8,-118.6,249.7,237.4)];


(lib.round_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(-20,-80);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-20,80);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-80,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.round_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.pine_3_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_7 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(7).call(this.frame_7).wait(1));

	// Слой 1
	this.instance = new lib.pine_3();
	this.instance.setTransform(0,0,0.38,0.38);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:93,alpha:0.012},6).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-19,-19.9,38,39.9);
p.frameBounds = [rect, new cjs.Rectangle(-18.9,-4.4,38,39.9), new cjs.Rectangle(-18.9,11.1,38,39.9), new cjs.Rectangle(-18.9,26.6,38,39.9), new cjs.Rectangle(-18.9,42.1,38,39.9), new cjs.Rectangle(-18.9,57.6,38,39.9), new cjs.Rectangle(-19,73.1,38,39.9), null];


(lib.ornament_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_12();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_11();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_10();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_9();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_8();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_7();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_6();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_5();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_4();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_3();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_2();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_1();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.cu_0();
	this.instance.setTransform(0,0,0.264,0.264);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AmtIlIAAxJINbAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-43,-55,86,110);
p.frameBounds = [rect];


(lib.ornament_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ApAECIiygXQA3jcg3j5ICogIIAokCIUVH0I0JH1g");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},20).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ah2IwQgngnAAg3QAAg3AngoIFylzIlylyQgngnAAg4QAAg3AngnQAngoA3AAQA2AAAnAoIHTHSQAnAoAAA1QAAA3gnAnInTHSQgnAog2AAQg3AAgngogAoXFvQgngnAAg4QAAg3AngnICyiyIiyixQgngnAAg3QAAg3AngoQAngnA4AAQA3AAAnAnIERERQAnAoAAA1QAAA3gnAnIkRERQgnAng3AAQg4AAgngng");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},30).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(110));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(110));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.inst1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.scrissor();
	this.instance.setTransform(249,10.7,1.277,1.277);

	this.instance_1 = new lib.pine_1();
	this.instance_1.setTransform(27.4,2.7,0.552,0.552,90);

	this.instance_2 = new lib.pine_2();
	this.instance_2.setTransform(-58.2,1.8,0.54,0.54,45);

	this.instance_3 = new lib.pine_2();
	this.instance_3.setTransform(-153.9,0,0.54,0.54,-30);

	this.instance_4 = new lib.pine_1();
	this.instance_4.setTransform(81.1,4.5,0.552,0.552);

	this.instance_5 = new lib.glue1_inv();
	this.instance_5.setTransform(-290.8,-10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-331.8,-97.4,663.8,194.8);
p.frameBounds = [rect];


(lib.ingr = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shugar2();
	this.instance.setTransform(2.9,42.4,0.65,0.79);

	this.instance_1 = new lib.shugar2();
	this.instance_1.setTransform(-4.9,10.7,0.65,0.79);

	this.instance_2 = new lib.butter2();
	this.instance_2.setTransform(-26,10.4,0.736,0.736);

	this.instance_3 = new lib.butter2();
	this.instance_3.setTransform(-52,-5.2,0.736,0.736);

	this.instance_4 = new lib.broken_egg2();
	this.instance_4.setTransform(-3,1.5);

	this.instance_5 = new lib.flour1();
	this.instance_5.setTransform(-6,28.5);

	this.instance_6 = new lib.flour1();
	this.instance_6.setTransform(6,-28.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-106,-83.5,212,167);
p.frameBounds = [rect];


(lib.hint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.hint_2_mc();
	this.instance.setTransform(-59.6,-12.6,1,1,-55.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-33.5,x:-36.6,y:-31.6},7).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:65.5,x:46.4,y:-15.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:-33.5,x:-36.6,y:-31.6},8).to({rotation:-55.9,x:-59.6,y:-12.6},7).wait(1));

	// graph
	this.instance_1 = new lib.hint_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120.5,-80,230.5,160);
p.frameBounds = [rect, new cjs.Rectangle(-116.9,-80,226.9,160), new cjs.Rectangle(-113.3,-80,223.3,160), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-110,-83.2,220,163.3), new cjs.Rectangle(-110,-86.5,220,166.5), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-93.5,220,173.6), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-94.5,220,174.6), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-93.9,220,173.9), new cjs.Rectangle(-110,-92.9,220,173), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-93.2,220,173.3), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-94.9,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.7,220,174.8), new cjs.Rectangle(-110,-93.8,220,173.9), new cjs.Rectangle(-110,-92.4,220,172.5), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-87.7,220,167.8), new cjs.Rectangle(-110,-84.8,220,164.8), new cjs.Rectangle(-110,-81.5,220,161.5), rect=new cjs.Rectangle(-110,-80,220,160), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-110,-82.7,220,162.7), new cjs.Rectangle(-110,-85.4,220,165.5), new cjs.Rectangle(-110,-88.1,220,168.1), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-92.7,220,172.8), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-95,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.6,220,174.6), new cjs.Rectangle(-110,-93.4,220,173.5), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-92.8,220,172.8), new cjs.Rectangle(-110,-93.6,220,173.7), new cjs.Rectangle(-110,-94.3,220,174.3), rect=new cjs.Rectangle(-110,-94.4,220,174.5), rect, new cjs.Rectangle(-110,-94.1,220,174.2), new cjs.Rectangle(-110,-93.4,220,173.4), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-86.5,220,166.6), new cjs.Rectangle(-110,-83.3,220,163.3), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-113.3,-80,223.4,160), new cjs.Rectangle(-117,-80,227,160), new cjs.Rectangle(-120.5,-80,230.5,160)];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cookie_main();
	this.instance.setTransform(396,450,0.575,0.575,0,0,0,0,-17.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.girl_mc();
	this.instance_1.setTransform(390.2,345,1,1,0,0,0,-9.8,35);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.dec_mc();
	this.instance_2.setTransform(400,600,1,1,0,180,0);

	this.instance_3 = new lib.dec_mc();
	this.instance_3.setTransform(400,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// graph
	this.instance_4 = new lib.gnom_main();
	this.instance_4.setTransform(140,220);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// graph
	this.instance_5 = new lib.table_2_mc();
	this.instance_5.setTransform(130,515,0.761,0.761);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-17,1600,712);
p.frameBounds = [rect];


(lib.gnom_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.instance = new lib.gnom_front_img();
	this.instance.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// accessory
	this.accessory = new lib.gnom_accessory_all();

	this.timeline.addTween(cjs.Tween.get(this.accessory).wait(1));

	// cap
	this.cap = new lib.gnom_hat_all();

	this.timeline.addTween(cjs.Tween.get(this.cap).wait(1));

	// beard
	this.beard = new lib.gnom_beard_all();

	this.timeline.addTween(cjs.Tween.get(this.beard).wait(1));

	// body
	this.instance_1 = new lib.gnom_body_img();
	this.instance_1.setTransform(-151,-198.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-151,-198.5,302,397);
p.frameBounds = [rect];


(lib.glaze_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.gb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.beard();
	this.instance.setTransform(0,-1,1.578,1.578);

	this.instance_1 = new lib.sock3_2();
	this.instance_1.setTransform(-1.5,6.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-101,-108.7,202,217.5);
p.frameBounds = [rect];


(lib.frame_location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.frame_location_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:0.301},39).to({alpha:1},40).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-95,160,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_exit_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9,scaleY:0.9},19).to({scaleX:1,scaleY:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, new cjs.Rectangle(-44.7,-24.8,89.6,49.8), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.2,-24.6,88.6,49.2), new cjs.Rectangle(-44,-24.4,88.1,49), new cjs.Rectangle(-43.8,-24.3,87.7,48.7), new cjs.Rectangle(-43.5,-24.2,87.2,48.4), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.1,-23.9,86.2,47.9), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-42.6,-23.6,85.3,47.3), new cjs.Rectangle(-42.3,-23.5,84.8,47.1), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-41.9,-23.2,83.9,46.6), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.4,-23,82.9,46.1), new cjs.Rectangle(-41.2,-22.8,82.4,45.8), new cjs.Rectangle(-40.9,-22.7,82,45.6), new cjs.Rectangle(-40.7,-22.6,81.5,45.3), new cjs.Rectangle(-40.5,-22.5,81,45), new cjs.Rectangle(-40.6,-22.5,81.3,45.2), new cjs.Rectangle(-40.7,-22.6,81.6,45.3), new cjs.Rectangle(-40.9,-22.7,81.9,45.5), new cjs.Rectangle(-41,-22.8,82.2,45.7), new cjs.Rectangle(-41.2,-22.9,82.5,45.8), new cjs.Rectangle(-41.3,-22.9,82.8,46), new cjs.Rectangle(-41.5,-23,83.1,46.2), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.8,-23.2,83.7,46.5), new cjs.Rectangle(-41.9,-23.3,84,46.7), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-42.2,-23.4,84.6,47), new cjs.Rectangle(-42.4,-23.5,84.9,47.2), new cjs.Rectangle(-42.5,-23.6,85.2,47.3), new cjs.Rectangle(-42.7,-23.7,85.5,47.5), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-43,-23.9,86.1,47.8), new cjs.Rectangle(-43.1,-23.9,86.4,48), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.4,-24.1,87,48.3), new cjs.Rectangle(-43.6,-24.2,87.3,48.5), new cjs.Rectangle(-43.7,-24.3,87.6,48.7), new cjs.Rectangle(-43.9,-24.4,87.9,48.8), new cjs.Rectangle(-44,-24.4,88.2,49), new cjs.Rectangle(-44.2,-24.5,88.5,49.2), new cjs.Rectangle(-44.3,-24.6,88.8,49.3), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.6,-24.8,89.4,49.7), new cjs.Rectangle(-44.8,-24.9,89.7,49.8), new cjs.Rectangle(-45,-25,90,50)];


(lib.corner_filters_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_filter_mc();
	this.instance.setTransform(14.9,-14.7,1,1,45,0,0,0.6,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.corner_filters_img();
	this.instance_1.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-99.3,189.4,189.3);
p.frameBounds = [rect];


(lib.cookie_decor_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.cookie_decor_0();

	this.instance_1 = new lib.cookie_decor_1_img();
	this.instance_1.setTransform(-162.5,-200.8);

	this.instance_2 = new lib.cookie_decor_2_img();
	this.instance_2.setTransform(-162.5,-200.8);

	this.instance_3 = new lib.cookie_decor_3_img();
	this.instance_3.setTransform(-162.5,-200.8);

	this.instance_4 = new lib.cookie_decor_4_img();
	this.instance_4.setTransform(-162.5,-200.8);

	this.instance_5 = new lib.cookie_decor_5_img();
	this.instance_5.setTransform(-162.5,-200.8);

	this.instance_6 = new lib.cookie_decor_6_img();
	this.instance_6.setTransform(-162.5,-200.8);

	this.instance_7 = new lib.cookie_decor_7_img();
	this.instance_7.setTransform(-162.5,-200.8);

	this.instance_8 = new lib.cookie_decor_8_img();
	this.instance_8.setTransform(-162.5,-200.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-200,325,400);
p.frameBounds = [rect, rect=new cjs.Rectangle(-162.5,-200.8,325,400), rect, rect, rect, rect, rect, rect, rect, null];


(lib.closet_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.glaze_0 = new lib.glaze_0_mc();
	this.glaze_0.setTransform(225,-130);

	this.ornament_0 = new lib.ornament_0_mc();
	this.ornament_0.setTransform(225,-130);

	this.topping_0 = new lib.topping_0_mc();
	this.topping_0.setTransform(225,-130);

	this.star_0 = new lib.star_0_mc();
	this.star_0.setTransform(225,-130);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.glaze_0}]}).to({state:[{t:this.ornament_0}]},1).to({state:[{t:this.topping_0}]},1).to({state:[{t:this.star_0}]},1).wait(1));

	// options
	this.glaze_11 = new lib.glaze_11_mc();
	this.glaze_11.setTransform(150,155);

	this.glaze_10 = new lib.glaze_10_mc();
	this.glaze_10.setTransform(50,155);

	this.glaze_9 = new lib.glaze_9_mc();
	this.glaze_9.setTransform(-50,155);

	this.glaze_8 = new lib.glaze_8_mc();
	this.glaze_8.setTransform(-150,155);

	this.glaze_7 = new lib.glaze_7_mc();
	this.glaze_7.setTransform(100,12);

	this.glaze_6 = new lib.glaze_6_mc();
	this.glaze_6.setTransform(0,12);

	this.glaze_5 = new lib.glaze_5_mc();
	this.glaze_5.setTransform(-100,12);

	this.glaze_4 = new lib.glaze_4_mc();
	this.glaze_4.setTransform(150,-138);

	this.glaze_3 = new lib.glaze_3_mc();
	this.glaze_3.setTransform(50,-138);

	this.glaze_2 = new lib.glaze_2_mc();
	this.glaze_2.setTransform(-50,-138);

	this.glaze_1 = new lib.glaze_1_mc();
	this.glaze_1.setTransform(-150,-138);

	this.ornament_13 = new lib.ornament_13_mc();
	this.ornament_13.setTransform(186,157);

	this.ornament_12 = new lib.ornament_12_mc();
	this.ornament_12.setTransform(92,157);

	this.ornament_11 = new lib.ornament_11_mc();
	this.ornament_11.setTransform(0,157);

	this.ornament_10 = new lib.ornament_10_mc();
	this.ornament_10.setTransform(-92,157);

	this.ornament_9 = new lib.ornament_9_mc();
	this.ornament_9.setTransform(-186,157);

	this.ornament_8 = new lib.ornament_8_mc();
	this.ornament_8.setTransform(100,15);

	this.ornament_7 = new lib.ornament_7_mc();
	this.ornament_7.setTransform(0,15);

	this.ornament_6 = new lib.ornament_6_mc();
	this.ornament_6.setTransform(-100,15);

	this.ornament_5 = new lib.ornament_5_mc();
	this.ornament_5.setTransform(186,-134);

	this.ornament_4 = new lib.ornament_4_mc();
	this.ornament_4.setTransform(92,-134);

	this.ornament_3 = new lib.ornament_3_mc();
	this.ornament_3.setTransform(0,-134);

	this.ornament_2 = new lib.ornament_2_mc();
	this.ornament_2.setTransform(-92,-134);

	this.ornament_1 = new lib.ornament_1_mc();
	this.ornament_1.setTransform(-186,-134);

	this.topping_9 = new lib.topping_9_mc();
	this.topping_9.setTransform(110,160);

	this.topping_8 = new lib.topping_8_mc();
	this.topping_8.setTransform(0,160);

	this.topping_7 = new lib.topping_7_mc();
	this.topping_7.setTransform(-110,160);

	this.topping_6 = new lib.topping_6_mc();
	this.topping_6.setTransform(100,15);

	this.topping_5 = new lib.topping_5_mc();
	this.topping_5.setTransform(0,15);

	this.topping_4 = new lib.topping_4_mc();
	this.topping_4.setTransform(-100,15);

	this.topping_3 = new lib.topping_3_mc();
	this.topping_3.setTransform(110,-134);

	this.topping_2 = new lib.topping_2_mc();
	this.topping_2.setTransform(0,-134);

	this.topping_1 = new lib.topping_1_mc();
	this.topping_1.setTransform(-110,-134);

	this.star_5 = new lib.star_5_mc();
	this.star_5.setTransform(0,19);

	this.star_4 = new lib.star_4_mc();
	this.star_4.setTransform(80,167);

	this.star_3 = new lib.star_3_mc();
	this.star_3.setTransform(-80,174);

	this.star_2 = new lib.star_2_mc();
	this.star_2.setTransform(80,-122);

	this.star_1 = new lib.star_1_mc();
	this.star_1.setTransform(-80,-125);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.glaze_1},{t:this.glaze_2},{t:this.glaze_3},{t:this.glaze_4},{t:this.glaze_5},{t:this.glaze_6},{t:this.glaze_7},{t:this.glaze_8},{t:this.glaze_9},{t:this.glaze_10},{t:this.glaze_11}]}).to({state:[{t:this.ornament_1},{t:this.ornament_2},{t:this.ornament_3},{t:this.ornament_4},{t:this.ornament_5},{t:this.ornament_6},{t:this.ornament_7},{t:this.ornament_8},{t:this.ornament_9},{t:this.ornament_10},{t:this.ornament_11},{t:this.ornament_12},{t:this.ornament_13}]},1).to({state:[{t:this.topping_1},{t:this.topping_2},{t:this.topping_3},{t:this.topping_4},{t:this.topping_5},{t:this.topping_6},{t:this.topping_7},{t:this.topping_8},{t:this.topping_9}]},1).to({state:[{t:this.star_1},{t:this.star_2},{t:this.star_3},{t:this.star_4},{t:this.star_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-216.1,-201.3,461.2,422.5);
p.frameBounds = [rect, new cjs.Rectangle(-229,-189,474,401), new cjs.Rectangle(-153,-189,398,404), new cjs.Rectangle(-145,-190,390,429)];


(lib.cap_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bk_5();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.cap_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bk_4();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.cap_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bk_3();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.cap_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bk_2();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.cap_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bk_1();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.cap_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.bow_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bu_7();
	this.instance.setTransform(0.1,0.1,0.3,0.3,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bow_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bu_6();
	this.instance.setTransform(0.1,0.1,0.3,0.3,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bow_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bu_5();
	this.instance.setTransform(0,0.1,0.3,0.3,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bow_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bu_4();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bow_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bu_3();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bow_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bu_2();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bu_1();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.bottom_jar_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bd_4();
	this.instance.setTransform(0.1,0,0.3,0.3,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bottom_jar_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bd_3();
	this.instance.setTransform(0.1,0,0.3,0.3,0,0,0,0.1,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bottom_jar_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bd_2();
	this.instance.setTransform(0,0,0.3,0.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AnBKJIAA0RIODAAIAAURg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-65,90,130);
p.frameBounds = [rect];


(lib.bottom_jar_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_2
	this.hero_2 = new lib.closet_2_mc();
	this.hero_2.setTransform(0,0,0.946,0.946);

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-204.5,-190.5,436.5,399.8);
p.frameBounds = [rect];


(lib.body_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{en:0,ru:1,de:2,fr:3,es:4,pt:5});

	// graph
	this.instance = new lib.hint_filter_en_img();
	this.instance.setTransform(-90,-30);

	this.instance_1 = new lib.hint_filter_ru_img();
	this.instance_1.setTransform(-90,-30);

	this.instance_2 = new lib.hint_filter_de_img();
	this.instance_2.setTransform(-90,-30);

	this.instance_3 = new lib.hint_filter_fr_img();
	this.instance_3.setTransform(-90,-30);

	this.instance_4 = new lib.hint_filter_es_img();
	this.instance_4.setTransform(-90,-30);

	this.instance_5 = new lib.hint_filter_pt_img();
	this.instance_5.setTransform(-90,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

	// decor
	this.instance_6 = new lib.hint_filter_arrow_mc();
	this.instance_6.setTransform(60,60);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-30,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.blick1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.blick();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.82,scaleY:0.82},7).to({scaleX:1,scaleY:1},7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect, new cjs.Rectangle(-87.6,-87.6,175.4,175.4), new cjs.Rectangle(-85.3,-85.3,170.8,170.8), new cjs.Rectangle(-83,-83,166.1,166.1), new cjs.Rectangle(-80.7,-80.7,161.6,161.6), new cjs.Rectangle(-78.4,-78.4,157,157), new cjs.Rectangle(-76.1,-76.1,152.3,152.3), new cjs.Rectangle(-73.8,-73.8,147.7,147.7), new cjs.Rectangle(-76.1,-76.1,152.3,152.3), new cjs.Rectangle(-78.4,-78.4,157,157), new cjs.Rectangle(-80.7,-80.7,161.6,161.6), new cjs.Rectangle(-83,-83,166.1,166.1), new cjs.Rectangle(-85.3,-85.3,170.8,170.8), new cjs.Rectangle(-87.6,-87.6,175.4,175.4), new cjs.Rectangle(-90,-90,180,180)];


(lib.banka_candle = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// flame
	this.instance = new lib.flame();
	this.instance.setTransform(6.6,-23.4,1,1,0,0,0,21.5,33.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// flame
	this.instance_1 = new lib.blick1();
	this.instance_1.setTransform(8.2,-61);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// candle
	this.instance_2 = new lib.banka_candle_img();
	this.instance_2.setTransform(-132.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-132.5,-200,265,400);
p.frameBounds = [rect];


(lib.b4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banka3();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banka0();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.b3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_39 = function() {
		/* this.stop();
		*/
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(39).call(this.frame_39).wait(1));

	// Слой 3
	this.instance = new lib.banka3();
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({alpha:1},39).wait(1));

	// Слой 2
	this.instance_1 = new lib.banka2();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:0.012},38).to({_off:true},1).wait(1));

	// Слой 1
	this.instance_2 = new lib.banka0();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.b2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka2();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.banka0();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-96.5,-145.7,193.1,291.5);
p.frameBounds = [rect];


(lib.arrow_24_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_23_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_22_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_21_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_20_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_19_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_17_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.animation_for_pointer_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_for_pointer_2_mc();
	this.instance.setTransform(0,0,0.111,0.111);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(35));

	// animation
	this.instance_1 = new lib.animation_for_pointer_2_mc();
	this.instance_1.setTransform(0,0,0.111,0.111);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(30));

	// animation
	this.instance_2 = new lib.animation_for_pointer_2_mc();
	this.instance_2.setTransform(0,0,0.111,0.111);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-10,-10,20,20), new cjs.Rectangle(-11.9,-11.9,24,24), new cjs.Rectangle(-13.9,-13.9,28,28), new cjs.Rectangle(-15.9,-15.9,32,32), new cjs.Rectangle(-17.9,-17.9,36,36), new cjs.Rectangle(-20,-20,40,40), new cjs.Rectangle(-23.9,-23.9,48,48), new cjs.Rectangle(-27.9,-27.9,56,56), new cjs.Rectangle(-31.9,-31.9,64,64), new cjs.Rectangle(-35.9,-35.9,72,72), new cjs.Rectangle(-39.9,-39.9,80,80), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-47.9,-47.9,96,96), new cjs.Rectangle(-51.9,-51.9,104,104), new cjs.Rectangle(-55.9,-55.9,112,112), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), rect=null, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.animation_for_pointer_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.anim_svetilnik41 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_15 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(15).call(this.frame_15).wait(1));

	// Слой 5
	this.instance = new lib.banka_uzor0();
	this.instance.setTransform(480.8,-259.9);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.77,scaleY:0.77,x:168.8,y:-80.1,alpha:1},14).wait(2));

	// Слой 4
	this.instance_1 = new lib.banka_decor0();
	this.instance_1.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:-0.1,scaleX:1.27,scaleY:1.27,x:168.8,y:-32.1},14).wait(2));

	// Слой 2
	this.instance_2 = new lib.b4();
	this.instance_2.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({regY:-0.1,scaleX:1.27,scaleY:1.27,x:168.8,y:-32.1},14).wait(2));

	// Слой 6
	this.instance_3 = new lib.banka_candle();
	this.instance_3.setTransform(166.9,-32,0.929,0.929);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15).to({_off:false},0).wait(1));

	// Слой 8
	this.instance_4 = new lib.slime_cook3();
	this.instance_4.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:-327.3,y:116.4,alpha:0.012},13).to({_off:true},1).wait(2));

	// Слой 1
	this.instance_5 = new lib.plate();
	this.instance_5.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:-321.8,y:126,alpha:0.012},13).to({_off:true},1).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-459.9,739.3,604.3);
p.frameBounds = [rect, new cjs.Rectangle(-153.2,-443.7,742,599), new cjs.Rectangle(-180.4,-427.6,744.8,593.6), new cjs.Rectangle(-207.6,-411.4,747.5,588.2), new cjs.Rectangle(-234.8,-395.4,750.3,582.9), new cjs.Rectangle(-262,-379.2,753,577.6), new cjs.Rectangle(-289.2,-363.1,755.8,572.2), new cjs.Rectangle(-316.5,-347,758.6,566.8), new cjs.Rectangle(-343.7,-330.8,761.3,561.4), new cjs.Rectangle(-370.9,-314.7,764,556.1), new cjs.Rectangle(-398.1,-298.5,766.8,550.7), new cjs.Rectangle(-425.3,-282.5,769.5,545.4), new cjs.Rectangle(-452.6,-266.3,772.3,540), new cjs.Rectangle(-479.9,-250.2,780.8,534.6), new cjs.Rectangle(46.4,-234.1,244.8,386.8), new cjs.Rectangle(43.8,-234.1,247.4,387.9)];


(lib.anim_svetilnik40 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.banka_decor0();
	this.instance.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.b4();
	this.instance_1.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.slime_cook3();
	this.instance_2.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 1
	this.instance_3 = new lib.plate();
	this.instance_3.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,553.4,325.2);
p.frameBounds = [rect];


(lib.anim_svetilnik39 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_63 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(63).call(this.frame_63).wait(1));

	// Слой 9
	this.instance = new lib.scrissors2();
	this.instance.setTransform(360.8,116.7,0.554,0.554,-38.8);

	this.instance_1 = new lib.scrissor();
	this.instance_1.setTransform(213.8,-53.3,1.004,1.004,126.2);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:298.8},11).to({rotation:-8.8,x:254.8,y:120.7},6).to({rotation:36.2,x:231.8,y:97.7},8).to({x:224.8,y:-34.3},26).to({_off:true,scaleX:1,scaleY:1,rotation:126.2,x:213.8,y:-53.3},1).wait(12));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(51).to({_off:false},1).to({x:115.9,y:-96.7,alpha:0.012},10).to({_off:true},1).wait(1));

	// Слой 15
	this.instance_2 = new lib.pine_3_1();
	this.instance_2.setTransform(233.5,-53.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(49).to({_off:false},0).to({_off:true},14).wait(1));

	// Слой 14
	this.instance_3 = new lib.pine_3_1();
	this.instance_3.setTransform(236.5,-12.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(41).to({_off:false},0).to({_off:true},22).wait(1));

	// Слой 13
	this.instance_4 = new lib.pine_3_1();
	this.instance_4.setTransform(237.5,44.5);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(30).to({_off:false},0).to({_off:true},33).wait(1));

	// Слой 12
	this.instance_5 = new lib.pine_3_1();
	this.instance_5.setTransform(240.5,83.5);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(20).to({_off:false},0).to({_off:true},43).wait(1));

	// Слой 11
	this.instance_6 = new lib.pine_3_1();
	this.instance_6.setTransform(284.5,105.5);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({_off:false},0).to({_off:true},54).wait(1));

	// Слой 10
	this.instance_7 = new lib.pine_3_1();
	this.instance_7.setTransform(335.3,104.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({_off:true},63).wait(1));

	// Слой 6
	this.instance_8 = new lib.pine_2();
	this.instance_8.setTransform(303.6,21.7,0.756,0.756);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).to({alpha:0.012},40).to({_off:true},1).wait(23));

	// Слой 5
	this.instance_9 = new lib.pine_1();
	this.instance_9.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(28).to({alpha:0.012},23).to({_off:true},1).wait(12));

	// Слой 7
	this.instance_10 = new lib.bankav_3();
	this.instance_10.setTransform(330.9,-35);
	this.instance_10.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).to({alpha:1},51).wait(13));

	// Слой 4
	this.instance_11 = new lib.bankav_2();
	this.instance_11.setTransform(330.9,-35);
	this.instance_11.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({alpha:1},51).wait(13));

	// Слой 2
	this.instance_12 = new lib.bankav_4();
	this.instance_12.setTransform(330.9,-35);

	this.instance_13 = new lib.bankav_1();
	this.instance_13.setTransform(330.9,-35);

	this.instance_14 = new lib.b4();
	this.instance_14.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(64));

	// Слой 8
	this.instance_15 = new lib.slime_cook3();
	this.instance_15.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(64));

	// Слой 1
	this.instance_16 = new lib.plate();
	this.instance_16.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(64));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,575.3,391.9);
p.frameBounds = [rect, rect=new cjs.Rectangle(-126,-180.7,553.4,348.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-126,-180.7,553.4,391.9), new cjs.Rectangle(-126,-180.7,553.4,352.8), new cjs.Rectangle(-126,-180.7,553.4,356.5), new cjs.Rectangle(-126,-180.7,553.4,359.7), new cjs.Rectangle(-126,-180.7,553.4,362.5), new cjs.Rectangle(-126,-180.7,553.4,364.7), new cjs.Rectangle(-126,-180.7,553.4,376.9), new cjs.Rectangle(-126,-180.7,553.4,364.2), new cjs.Rectangle(-126,-180.7,553.4,361.3), new cjs.Rectangle(-126,-180.7,553.4,357.8), new cjs.Rectangle(-126,-180.7,553.4,353.6), new cjs.Rectangle(-126,-180.7,553.4,348.8), new cjs.Rectangle(-126,-180.7,553.4,343.5), new cjs.Rectangle(-126,-180.7,553.4,337.5), new cjs.Rectangle(-126,-180.7,553.4,367.3), rect=new cjs.Rectangle(-126,-180.7,553.4,326.7), rect, new cjs.Rectangle(-126,-180.7,553.4,326.9), rect=new cjs.Rectangle(-126,-180.7,553.4,326.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-126,-180.7,553.4,326.9), rect=new cjs.Rectangle(-126,-180.7,553.4,325.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik38 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 9
	this.instance = new lib.scrissor();
	this.instance.setTransform(376.8,135.7,1.057,1.057,16);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.pine_2();
	this.instance_1.setTransform(303.6,21.7,0.756,0.756);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 5
	this.instance_2 = new lib.pine_1();
	this.instance_2.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 2
	this.instance_3 = new lib.bankav_4();
	this.instance_3.setTransform(330.9,-35);

	this.instance_4 = new lib.bankav_1();
	this.instance_4.setTransform(330.9,-35);

	this.instance_5 = new lib.b4();
	this.instance_5.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 8
	this.instance_6 = new lib.slime_cook3();
	this.instance_6.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,584.3,389.2);
p.frameBounds = [rect];


(lib.anim_svetilnik37 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_49 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(49).call(this.frame_49).wait(1));

	// Слой 9
	this.instance = new lib.scrissors2();
	this.instance.setTransform(443.8,-109.3,0.599,0.599,-133.2);

	this.instance_1 = new lib.scrissor();
	this.instance_1.setTransform(376.8,135.7,1.057,1.057,16);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:439.8,y:-4.3},11).to({rotation:-118.2,x:444.8,y:60.7},12).to({rotation:-88.2,x:425.8,y:91.7},10).to({rotation:-67.8,x:376.8,y:118.7},11).to({_off:true,scaleX:1.06,scaleY:1.06,rotation:16,y:135.7},1).wait(5));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(44).to({_off:false},1).wait(5));

	// Слой 17
	this.instance_2 = new lib.pine_3_1();
	this.instance_2.setTransform(368.5,109.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).to({_off:true},10).wait(1));

	// Слой 16
	this.instance_3 = new lib.pine_3_1();
	this.instance_3.setTransform(403.5,109.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(32).to({_off:false},0).to({_off:true},17).wait(1));

	// Слой 15
	this.instance_4 = new lib.pine_3_1();
	this.instance_4.setTransform(402.5,104.5);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(24).to({_off:false},0).to({_off:true},25).wait(1));

	// Слой 14
	this.instance_5 = new lib.pine_3_1();
	this.instance_5.setTransform(419.5,77.5);
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(17).to({_off:false},0).to({_off:true},32).wait(1));

	// Слой 13
	this.instance_6 = new lib.pine_3_1();
	this.instance_6.setTransform(435.5,13.5);
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(7).to({_off:false},0).to({_off:true},42).wait(1));

	// Слой 12
	this.instance_7 = new lib.pine_3_1();
	this.instance_7.setTransform(434.5,-43.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({_off:true},49).wait(1));

	// Слой 7
	this.instance_8 = new lib.pine_2();
	this.instance_8.setTransform(353.9,19.9,0.739,0.739,0,9.3,-170.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(22).to({alpha:0.012},22).to({_off:true},1).wait(5));

	// Слой 6
	this.instance_9 = new lib.pine_2();
	this.instance_9.setTransform(303.6,21.7,0.756,0.756);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(50));

	// Слой 5
	this.instance_10 = new lib.pine_1();
	this.instance_10.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(50));

	// Слой 4
	this.instance_11 = new lib.pine_1();
	this.instance_11.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).to({alpha:0.012},38).to({_off:true},1).wait(11));

	// Слой 11
	this.instance_12 = new lib.bankav_4();
	this.instance_12.setTransform(330.9,-35);
	this.instance_12.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).to({alpha:1},44).wait(6));

	// Слой 10
	this.instance_13 = new lib.bankav_1();
	this.instance_13.setTransform(330.9,-35);
	this.instance_13.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).to({alpha:1},44).wait(6));

	// Слой 2
	this.instance_14 = new lib.b4();
	this.instance_14.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(50));

	// Слой 8
	this.instance_15 = new lib.slime_cook3();
	this.instance_15.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(50));

	// Слой 1
	this.instance_16 = new lib.plate();
	this.instance_16.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(50));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-205.8,672.8,352);
p.frameBounds = [rect, rect=new cjs.Rectangle(-126,-180.7,637.8,326.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-126,-180.7,668.8,326.9), rect=new cjs.Rectangle(-126,-180.7,637.8,326.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-126,-180.7,668.8,340.9), rect=new cjs.Rectangle(-126,-180.7,637.8,326.9), rect, rect, new cjs.Rectangle(-126,-180.7,637.8,328.8), new cjs.Rectangle(-126,-180.7,637.8,332.3), new cjs.Rectangle(-126,-180.7,637.8,335.6), new cjs.Rectangle(-126,-180.7,637.8,338.7), new cjs.Rectangle(-126,-180.7,637.8,341.5), new cjs.Rectangle(-126,-180.7,637.8,344.3), new cjs.Rectangle(-126,-180.7,637.8,349.3), new cjs.Rectangle(-126,-180.7,637.8,348.8), new cjs.Rectangle(-126,-180.7,637.8,350.7), new cjs.Rectangle(-126,-180.7,637.8,352.4), new cjs.Rectangle(-126,-180.7,637.8,354.2), new cjs.Rectangle(-126,-180.7,638,355.8), new cjs.Rectangle(-126,-180.7,594.1,357.4), new cjs.Rectangle(-126,-180.7,589.1,358.9), new cjs.Rectangle(-126,-180.7,583.9,360.4), new cjs.Rectangle(-126,-180.7,580.5,361.7), new cjs.Rectangle(-126,-180.7,580.5,363), new cjs.Rectangle(-126,-180.7,593.4,395.5), rect=new cjs.Rectangle(-126,-180.7,584.3,389.2), rect, rect, rect, rect];


(lib.anim_svetilnik36 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 9
	this.instance = new lib.scrissor();
	this.instance.setTransform(474.8,-122.3,1.277,1.277,-66.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.pine_2();
	this.instance_1.setTransform(353.9,19.9,0.739,0.739,0,9.3,-170.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.pine_2();
	this.instance_2.setTransform(303.6,21.7,0.756,0.756);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.pine_1();
	this.instance_3.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 4
	this.instance_4 = new lib.pine_1();
	this.instance_4.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 2
	this.instance_5 = new lib.b4();
	this.instance_5.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 8
	this.instance_6 = new lib.slime_cook3();
	this.instance_6.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-225.2,695.8,371.4);
p.frameBounds = [rect];


(lib.anim_svetilnik35 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 9
	this.instance = new lib.scrissor();
	this.instance.setTransform(422.8,272.6,1.277,1.277);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-66.8,x:474.8,y:-122.3},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.pine_2();
	this.instance_1.setTransform(353.9,19.9,0.739,0.739,0,9.3,-170.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 6
	this.instance_2 = new lib.pine_2();
	this.instance_2.setTransform(303.6,21.7,0.756,0.756);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 5
	this.instance_3 = new lib.pine_1();
	this.instance_3.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 4
	this.instance_4 = new lib.pine_1();
	this.instance_4.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 2
	this.instance_5 = new lib.b4();
	this.instance_5.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 8
	this.instance_6 = new lib.slime_cook3();
	this.instance_6.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,638,521.1);
p.frameBounds = [rect, new cjs.Rectangle(-126,-180.7,638.6,482.9), new cjs.Rectangle(-126,-180.7,644.1,443.7), new cjs.Rectangle(-126,-180.7,648.2,403.1), new cjs.Rectangle(-126,-180.7,650.8,361.1), rect=new cjs.Rectangle(-126,-180.7,652.2,326.9), rect, new cjs.Rectangle(-126,-180.7,651.3,326.9), new cjs.Rectangle(-126,-180.7,649.2,326.9), new cjs.Rectangle(-126,-225.2,695.8,371.4)];


(lib.anim_svetilnik34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.pine_2();
	this.instance.setTransform(353.9,19.9,0.739,0.739,0,9.3,-170.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.pine_2();
	this.instance_1.setTransform(303.6,21.7,0.756,0.756);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 5
	this.instance_2 = new lib.pine_1();
	this.instance_2.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 4
	this.instance_3 = new lib.pine_1();
	this.instance_3.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 2
	this.instance_4 = new lib.b4();
	this.instance_4.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 8
	this.instance_5 = new lib.slime_cook3();
	this.instance_5.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 10
	this.instance_6 = new lib.scrissor();
	this.instance_6.setTransform(422.8,272.6,1.277,1.277);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,638,521.1);
p.frameBounds = [rect];


(lib.anim_svetilnik33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 7
	this.instance = new lib.pine_2();
	this.instance.setTransform(20,261.9,0.54,0.54,0,9.3,-170.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.74,scaleY:0.74,x:353.9,y:19.9},14).wait(1));

	// Слой 6
	this.instance_1 = new lib.pine_2();
	this.instance_1.setTransform(303.6,21.7,0.756,0.756);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Слой 5
	this.instance_2 = new lib.pine_1();
	this.instance_2.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

	// Слой 4
	this.instance_3 = new lib.pine_1();
	this.instance_3.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15));

	// Слой 2
	this.instance_4 = new lib.b4();
	this.instance_4.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(15));

	// Слой 8
	this.instance_5 = new lib.slime_cook3();
	this.instance_5.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(15));

	// Слой 10
	this.instance_6 = new lib.scrissor();
	this.instance_6.setTransform(422.8,272.6,1.277,1.277);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(15));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,638,531.6);
p.frameBounds = [rect, rect=new cjs.Rectangle(-126,-180.7,638,521.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 6
	this.instance = new lib.pine_2();
	this.instance.setTransform(303.6,21.7,0.756,0.756);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 5
	this.instance_1 = new lib.pine_1();
	this.instance_1.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 4
	this.instance_2 = new lib.pine_1();
	this.instance_2.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 2
	this.instance_3 = new lib.b4();
	this.instance_3.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.slime_cook3();
	this.instance_4.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 10
	this.instance_5 = new lib.scrissor();
	this.instance_5.setTransform(422.8,272.6,1.277,1.277);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(20,261.9,0.54,0.54,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,638,540.1);
p.frameBounds = [rect];


(lib.anim_svetilnik31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 6
	this.instance = new lib.pine_2();
	this.instance.setTransform(115.7,263.7,0.54,0.54,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.76,scaleY:0.76,rotation:0,x:303.6,y:21.7},14).wait(1));

	// Слой 5
	this.instance_1 = new lib.pine_1();
	this.instance_1.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Слой 4
	this.instance_2 = new lib.pine_1();
	this.instance_2.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

	// Слой 2
	this.instance_3 = new lib.b4();
	this.instance_3.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15));

	// Слой 8
	this.instance_4 = new lib.slime_cook3();
	this.instance_4.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(15));

	// Слой 10
	this.instance_5 = new lib.scrissor();
	this.instance_5.setTransform(422.8,272.6,1.277,1.277);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(20,261.9,0.54,0.54,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(15));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,638,540.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 5
	this.instance = new lib.pine_1();
	this.instance.setTransform(265.9,33.5,0.627,0.627,0,-54.2,125.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.pine_1();
	this.instance_1.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.b4();
	this.instance_2.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.slime_cook3();
	this.instance_3.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(422.8,272.6,1.277,1.277);

	this.instance_5 = new lib.pine_2();
	this.instance_5.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(20,261.9,0.54,0.54,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,638,540.1);
p.frameBounds = [rect];


(lib.anim_svetilnik29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 5
	this.instance = new lib.pine_1();
	this.instance.setTransform(254.9,266.4,0.552,0.552,0,-39.2,140.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.63,scaleY:0.63,skewX:-54.2,skewY:125.8,x:265.9,y:33.5},14).wait(1));

	// Слой 4
	this.instance_1 = new lib.pine_1();
	this.instance_1.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Слой 2
	this.instance_2 = new lib.b4();
	this.instance_2.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

	// Слой 8
	this.instance_3 = new lib.slime_cook3();
	this.instance_3.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15));

	// Слой 10
	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(422.8,272.6,1.277,1.277);

	this.instance_5 = new lib.pine_2();
	this.instance_5.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(20,261.9,0.54,0.54,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(15));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,638,548.1);
p.frameBounds = [rect, rect=new cjs.Rectangle(-126,-180.7,638,540.1), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.pine_1();
	this.instance.setTransform(398.1,27.9,0.626,0.626,54.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.b4();
	this.instance_1.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.slime_cook3();
	this.instance_2.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(422.8,272.6,1.277,1.277);

	this.instance_4 = new lib.pine_2();
	this.instance_4.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_5 = new lib.pine_2();
	this.instance_5.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_6 = new lib.pine_1();
	this.instance_6.setTransform(254.9,266.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,638,540.1);
p.frameBounds = [rect];


(lib.anim_svetilnik27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 4
	this.instance = new lib.pine_1();
	this.instance.setTransform(201.2,264.6,0.552,0.552,90);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.63,scaleY:0.63,rotation:54.1,x:398.1,y:27.9},14).wait(1));

	// Слой 2
	this.instance_1 = new lib.b4();
	this.instance_1.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Слой 8
	this.instance_2 = new lib.slime_cook3();
	this.instance_2.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(422.8,272.6,1.277,1.277);

	this.instance_4 = new lib.pine_2();
	this.instance_4.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_5 = new lib.pine_2();
	this.instance_5.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_6 = new lib.pine_1();
	this.instance_6.setTransform(254.9,266.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(15));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,631.8,540.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-126,-180.7,638,540.1)];


(lib.anim_svetilnik26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.b4();
	this.instance.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 8
	this.instance_1 = new lib.slime_cook3();
	this.instance_1.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 10
	this.instance_2 = new lib.scrissor();
	this.instance_2.setTransform(422.8,272.6,1.277,1.277);

	this.instance_3 = new lib.pine_1();
	this.instance_3.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_4 = new lib.pine_2();
	this.instance_4.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_5 = new lib.pine_2();
	this.instance_5.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_6 = new lib.pine_1();
	this.instance_6.setTransform(254.9,266.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,631.8,540.1);
p.frameBounds = [rect];


(lib.anim_svetilnik25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_41 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(41).call(this.frame_41).wait(1));

	// Слой 4
	this.instance = new lib.glue2();
	this.instance.setTransform(177.5,49.7,0.734,0.734,105);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:337.4},9).to({x:181.5,y:74.7},11).to({x:333.4,y:58.7},11).to({rotation:45,x:32.3,y:50.7,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_1 = new lib.b4();
	this.instance_1.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(42));

	// Слой 8
	this.instance_2 = new lib.slime_cook3();
	this.instance_2.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(42));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(422.8,272.6,1.277,1.277);

	this.instance_4 = new lib.pine_1();
	this.instance_4.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_5 = new lib.pine_2();
	this.instance_5.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_7 = new lib.pine_1();
	this.instance_7.setTransform(254.9,266.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(42));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(42));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-126,-180.7,631.8,540.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.glue2();
	this.instance.setTransform(-114.4,227.7,0.734,0.734);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:105,x:177.5,y:49.7},9).wait(1));

	// Слой 2
	this.instance_1 = new lib.b4();
	this.instance_1.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 8
	this.instance_2 = new lib.slime_cook3();
	this.instance_2.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(422.8,272.6,1.277,1.277);

	this.instance_4 = new lib.pine_1();
	this.instance_4.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_5 = new lib.pine_2();
	this.instance_5.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_7 = new lib.pine_1();
	this.instance_7.setTransform(254.9,266.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-161.4,-180.7,667.2,540.1);
p.frameBounds = [rect, new cjs.Rectangle(-146.8,-180.7,652.6,540.1), new cjs.Rectangle(-129.8,-180.7,635.6,540.1), rect=new cjs.Rectangle(-126,-180.7,631.8,540.1), rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.b4();
	this.instance.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 8
	this.instance_1 = new lib.slime_cook3();
	this.instance_1.setTransform(26.5,-23.5,0.73,0.73,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 10
	this.instance_2 = new lib.glue1_inv();
	this.instance_2.setTransform(-117,251.9);

	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(422.8,272.6,1.277,1.277);

	this.instance_4 = new lib.pine_1();
	this.instance_4.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_5 = new lib.pine_2();
	this.instance_5.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_7 = new lib.pine_1();
	this.instance_7.setTransform(254.9,266.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-158,-180.7,663.8,540.1);
p.frameBounds = [rect];


(lib.anim_svetilnik22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_79 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Слой 2
	this.instance = new lib.b2();
	this.instance.setTransform(322.9,-31.5);

	this.instance_1 = new lib.b3();
	this.instance_1.setTransform(197.9,-64.5);
	this.instance_1._off = true;

	this.instance_2 = new lib.b4();
	this.instance_2.setTransform(330.9,-35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},13).to({state:[{t:this.instance}]},11).to({state:[{t:this.instance_1}]},12).to({state:[{t:this.instance_1}]},18).to({state:[{t:this.instance_1}]},19).to({state:[{t:this.instance_2}]},6).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:143.9,y:-69.5},13).to({x:-71.1},11).to({_off:true,x:197.9,y:-64.5},12).wait(44));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(24).to({_off:false},12).to({x:-102.1,y:-54.5},18).to({x:220.9,y:-58.5},19).to({_off:true,x:330.9,y:-35},6).wait(1));

	// Слой 8
	this.instance_3 = new lib.slime_cook3();
	this.instance_3.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(13).to({scaleX:0.73,scaleY:0.73},60).wait(7));

	// Слой 10
	this.instance_4 = new lib.glue1_inv();
	this.instance_4.setTransform(-117,251.9);

	this.instance_5 = new lib.scrissor();
	this.instance_5.setTransform(422.8,272.6,1.277,1.277);

	this.instance_6 = new lib.pine_1();
	this.instance_6.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_7 = new lib.pine_2();
	this.instance_7.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_8 = new lib.pine_2();
	this.instance_8.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_9 = new lib.pine_1();
	this.instance_9.setTransform(254.9,266.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(80));

	// Слой 1
	this.instance_10 = new lib.plate();
	this.instance_10.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-158,-180.7,663.8,540.1);
p.frameBounds = [rect, new cjs.Rectangle(-158,-180.5,663.8,539.8), new cjs.Rectangle(-158,-183.1,663.8,542.5), new cjs.Rectangle(-158,-186,663.8,545.4), new cjs.Rectangle(-158,-189,663.8,548.3), new cjs.Rectangle(-158,-191.9,663.8,551.2), new cjs.Rectangle(-158,-194.8,663.8,554.2), new cjs.Rectangle(-158,-197.7,663.8,557.1), new cjs.Rectangle(-158,-200.7,663.8,560), new cjs.Rectangle(-158,-203.6,663.8,562.9), new cjs.Rectangle(-158,-206.5,663.8,565.9), new cjs.Rectangle(-158,-209.4,663.8,568.8), new cjs.Rectangle(-158,-212.4,663.8,571.7), rect=new cjs.Rectangle(-158,-215.3,663.8,574.6), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-167.6,-215.3,673.4,574.6), new cjs.Rectangle(-158,-214.9,663.8,574.2), new cjs.Rectangle(-158,-214.4,663.8,573.8), new cjs.Rectangle(-158,-214,663.8,573.4), new cjs.Rectangle(-158,-213.6,663.8,573), new cjs.Rectangle(-158,-213.2,663.8,572.5), new cjs.Rectangle(-158,-212.8,663.8,572.1), new cjs.Rectangle(-158,-212.4,663.8,571.7), new cjs.Rectangle(-158,-211.9,663.8,571.3), new cjs.Rectangle(-158,-211.5,663.8,570.9), new cjs.Rectangle(-158,-211.1,663.8,570.5), new cjs.Rectangle(-158,-210.7,663.8,570), new cjs.Rectangle(-158,-210.3,663.8,569.6), new cjs.Rectangle(-158,-209.7,663.8,569.1), new cjs.Rectangle(-158,-209.2,663.8,568.5), new cjs.Rectangle(-158,-208.6,663.8,568), new cjs.Rectangle(-158,-208.1,663.8,567.4), new cjs.Rectangle(-158,-207.5,663.8,566.8), new cjs.Rectangle(-158,-206.9,663.8,566.3), new cjs.Rectangle(-158,-206.4,663.8,565.7), new cjs.Rectangle(-158,-205.8,663.8,565.2), new cjs.Rectangle(-158,-205.3,663.8,564.6), new cjs.Rectangle(-158,-204.7,663.8,564.1), new cjs.Rectangle(-158,-204.2,663.8,563.5), new cjs.Rectangle(-158,-203.6,663.8,563), new cjs.Rectangle(-158,-203.1,663.8,562.4), new cjs.Rectangle(-158,-202.5,663.8,561.8), new cjs.Rectangle(-158,-201.9,663.8,561.3), new cjs.Rectangle(-165.3,-201.4,671.1,560.7), new cjs.Rectangle(-182,-200.8,687.8,560.2), new cjs.Rectangle(-198.6,-200.3,704.4,559.6), new cjs.Rectangle(-181.6,-200.5,687.4,559.8), new cjs.Rectangle(-164.6,-200.7,670.4,560), new cjs.Rectangle(-158,-200.9,663.8,560.3), new cjs.Rectangle(-158,-201.1,663.8,560.5), new cjs.Rectangle(-158,-201.3,663.8,560.7), new cjs.Rectangle(-158,-201.5,663.8,560.9), new cjs.Rectangle(-158,-201.7,663.8,561.1), new cjs.Rectangle(-158,-202,663.8,561.3), new cjs.Rectangle(-158,-202.2,663.8,561.5), new cjs.Rectangle(-158,-202.4,663.8,561.7), new cjs.Rectangle(-158,-202.6,663.8,561.9), new cjs.Rectangle(-158,-202.8,663.8,562.2), new cjs.Rectangle(-158,-203,663.8,562.4), new cjs.Rectangle(-158,-203.2,663.8,562.6), new cjs.Rectangle(-158,-203.4,663.8,562.8), new cjs.Rectangle(-158,-203.6,663.8,563), new cjs.Rectangle(-158,-203.9,663.8,563.2), new cjs.Rectangle(-158,-204.1,663.8,563.4), new cjs.Rectangle(-158,-204.3,663.8,563.6), new cjs.Rectangle(-158,-200.3,663.8,559.7), new cjs.Rectangle(-158,-196.4,663.8,555.8), new cjs.Rectangle(-158,-192.5,663.8,551.8), new cjs.Rectangle(-158,-188.6,663.8,547.9), new cjs.Rectangle(-158,-184.7,663.8,544), new cjs.Rectangle(-158,-180.7,663.8,540.1)];


(lib.anim_svetilnik21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka2();
	this.instance.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.banka0();
	this.instance_1.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.slime_cook3();
	this.instance_2.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.glue1_inv();
	this.instance_3.setTransform(-117,251.9);

	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(422.8,272.6,1.277,1.277);

	this.instance_5 = new lib.pine_1();
	this.instance_5.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_7 = new lib.pine_2();
	this.instance_7.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_8 = new lib.pine_1();
	this.instance_8.setTransform(254.9,266.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 1
	this.instance_9 = new lib.plate();
	this.instance_9.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-158,-180.7,663.8,540.1);
p.frameBounds = [rect];


(lib.anim_svetilnik20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_61 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(61).call(this.frame_61).wait(1));

	// Слой 5
	this.instance = new lib.glue2();
	this.instance.setTransform(159.5,-52.2,0.734,0.734,105);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:67.7},7).to({x:221,y:-98.2},8).to({x:263,y:37.7},8).to({x:279,y:-50.2},10).to({x:314.3,y:74.7},9).to({x:329.3,y:-57.2},11).to({rotation:0,x:-114.4,y:227.7},7).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_1 = new lib.banka2();
	this.instance_1.setTransform(322.9,-31.5);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},53).wait(9));

	// Слой 4
	this.instance_2 = new lib.banka0();
	this.instance_2.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(62));

	// Слой 8
	this.instance_3 = new lib.slime_cook3();
	this.instance_3.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(62));

	// Слой 10
	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(422.8,272.6,1.277,1.277);

	this.instance_5 = new lib.pine_1();
	this.instance_5.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_7 = new lib.pine_2();
	this.instance_7.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_8 = new lib.pine_1();
	this.instance_8.setTransform(254.9,266.4,0.552,0.552);

	this.instance_9 = new lib.glue1_inv();
	this.instance_9.setTransform(-117,251.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_9}]},61).wait(1));

	// Слой 1
	this.instance_10 = new lib.plate();
	this.instance_10.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(62));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130.7,-180.7,636.5,540.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-161.4,-180.7,667.2,540.1), new cjs.Rectangle(-158,-180.7,663.8,540.1)];


(lib.anim_svetilnik19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 5
	this.instance = new lib.glue2();
	this.instance.setTransform(-114.4,227.7,0.734,0.734);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:105,x:159.5,y:-52.2},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.banka0();
	this.instance_1.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 8
	this.instance_2 = new lib.slime_cook3();
	this.instance_2.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(422.8,272.6,1.277,1.277);

	this.instance_4 = new lib.pine_1();
	this.instance_4.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_5 = new lib.pine_2();
	this.instance_5.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_6 = new lib.pine_2();
	this.instance_6.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_7 = new lib.pine_1();
	this.instance_7.setTransform(254.9,266.4,0.552,0.552);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-161.4,-180.7,667.2,540.1);
p.frameBounds = [rect, new cjs.Rectangle(-148.8,-180.7,654.6,540.1), new cjs.Rectangle(-133.8,-180.7,639.6,540.1), rect=new cjs.Rectangle(-130.7,-180.7,636.5,540.1), rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 8
	this.instance = new lib.slime_cook3();
	this.instance.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.scrissor();
	this.instance_1.setTransform(422.8,272.6,1.277,1.277);

	this.instance_2 = new lib.pine_1();
	this.instance_2.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_3 = new lib.pine_2();
	this.instance_3.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_4 = new lib.pine_2();
	this.instance_4.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_5 = new lib.pine_1();
	this.instance_5.setTransform(254.9,266.4,0.552,0.552);

	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-117,251.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 2
	this.instance_7 = new lib.banka0();
	this.instance_7.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-158,-180.7,663.8,540.1);
p.frameBounds = [rect];


(lib.anim_svetilnik17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_110 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(110).call(this.frame_110).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(129.6,-6,0.703,0.703,-86.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-109.7,x:115.6,y:32},11).to({rotation:-79.7,x:103,y:-86},13).to({rotation:-109.7,x:115.6,y:32},12).to({rotation:-79.7,x:103,y:-86},13).to({rotation:-109.7,x:115.6,y:32},12).to({rotation:-79.7,x:103,y:-86},13).to({rotation:-49.7,x:340,y:-15,alpha:0.012},9).to({_off:true},1).wait(27));

	// Слой 8
	this.instance_1 = new lib.slime_cook3();
	this.instance_1.setTransform(26.5,-23.5,0.804,0.804,-24.1);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},69).wait(42));

	// Слой 6
	this.instance_2 = new lib.b1();
	this.instance_2.setTransform(25.4,-51.9,0.88,0.88);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({alpha:0.012},69).to({_off:true},1).wait(41));

	// Слой 5
	this.instance_3 = new lib.b1();
	this.instance_3.setTransform(25.4,5.4,0.88,0.88);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({alpha:0.012},69).to({_off:true},1).wait(41));

	// Слой 7
	this.instance_4 = new lib.slime_cook1();
	this.instance_4.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({_off:true},70).wait(41));

	// Слой 10
	this.instance_5 = new lib.blesk1_inv();
	this.instance_5.setTransform(412.8,264.4);

	this.instance_6 = new lib.scrissor();
	this.instance_6.setTransform(422.8,272.6,1.277,1.277);

	this.instance_7 = new lib.pine_1();
	this.instance_7.setTransform(201.2,264.6,0.552,0.552,90);

	this.instance_8 = new lib.pine_2();
	this.instance_8.setTransform(115.7,263.7,0.54,0.54,45);

	this.instance_9 = new lib.pine_2();
	this.instance_9.setTransform(20,261.9,0.54,0.54,-30);

	this.instance_10 = new lib.pine_1();
	this.instance_10.setTransform(254.9,266.4,0.552,0.552);

	this.instance_11 = new lib.glue1_inv();
	this.instance_11.setTransform(-117,251.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5}]}).to({state:[{t:this.instance_5}]},85).to({state:[{t:this.instance_5}]},12).to({state:[]},1).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]},12).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(85).to({y:454.4,alpha:0.012},12).to({_off:true},1).wait(13));

	// Слой 9
	this.instance_12 = new lib.krahmal_inv();
	this.instance_12.setTransform(-81,262.9);

	this.instance_13 = new lib.inst1();
	this.instance_13.setTransform(173.9,457.9);
	this.instance_13.alpha = 0.012;
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(85).to({y:452.9,alpha:0.012},12).to({_off:true},1).wait(13));
	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(99).to({_off:false},0).to({y:261.9,alpha:1},10).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_14 = new lib.banka0();
	this.instance_14.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(111));

	// Слой 1
	this.instance_15 = new lib.plate();
	this.instance_15.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(111));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-180.7,650.8,525.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-157.5,-180.7,650.8,541), new cjs.Rectangle(-157.5,-180.7,650.8,556.8), new cjs.Rectangle(-157.5,-180.7,650.8,572.7), new cjs.Rectangle(-157.5,-180.7,650.8,588.5), new cjs.Rectangle(-157.5,-180.7,650.8,604.3), new cjs.Rectangle(-157.5,-180.7,650.8,620.2), new cjs.Rectangle(-157.5,-180.7,650.8,636), new cjs.Rectangle(-157.5,-180.7,650.8,651.8), new cjs.Rectangle(-157.5,-180.7,650.8,667.7), new cjs.Rectangle(-157.5,-180.7,650.8,683.5), new cjs.Rectangle(-157.5,-180.7,650.8,699.3), new cjs.Rectangle(-157.5,-180.7,650.8,715.2), new cjs.Rectangle(-130.7,-180.7,550.1,325.2), new cjs.Rectangle(-158,-180.7,663.8,736), new cjs.Rectangle(-158,-180.7,663.8,716.4), new cjs.Rectangle(-158,-180.7,663.8,696.8), new cjs.Rectangle(-158,-180.7,663.8,677.2), new cjs.Rectangle(-158,-180.7,663.8,657.6), new cjs.Rectangle(-158,-180.7,663.8,638.1), new cjs.Rectangle(-158,-180.7,663.8,618.5), new cjs.Rectangle(-158,-180.7,663.8,598.9), new cjs.Rectangle(-158,-180.7,663.8,579.3), new cjs.Rectangle(-158,-180.7,663.8,559.7), rect=new cjs.Rectangle(-158,-180.7,663.8,540.1), rect];


(lib.anim_svetilnik16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_43 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(43).call(this.frame_43).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(229.6,5,0.771,0.771,-52.7);

	this.instance_1 = new lib.spoon3();
	this.instance_1.setTransform(363.6,166,0.489,0.489,157.3);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.49,scaleY:0.49,rotation:-202.7,x:363.6,y:166},7).to({_off:true},1).wait(11).to({_off:false,scaleX:0.7,scaleY:0.7,rotation:-86.5,x:129.6,y:-6},1).to({scaleX:0.49,scaleY:0.49,rotation:-202.7,x:363.6,y:166},10).to({_off:true},1).wait(11).to({_off:false,scaleX:0.7,scaleY:0.7,rotation:-86.5,x:129.6,y:-6},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(7).to({_off:false},1).to({scaleX:0.7,scaleY:0.7,rotation:-86.5,x:129.6,y:-6},11).to({_off:true},1).wait(10).to({_off:false,scaleX:0.49,scaleY:0.49,rotation:-202.7,x:363.6,y:166},1).to({scaleX:0.7,scaleY:0.7,rotation:-86.5,x:129.6,y:-6},11).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_2 = new lib.b1();
	this.instance_2.setTransform(25.4,5.4,0.88,0.88);

	this.instance_3 = new lib.b1();
	this.instance_3.setTransform(25.4,5.4,0.88,0.88);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_2,p:{y:5.4}}]},20).to({state:[{t:this.instance_3},{t:this.instance_2,p:{y:-51.9}}]},23).wait(1));

	// Слой 7
	this.instance_4 = new lib.slime_cook1();
	this.instance_4.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(44));

	// Слой 2
	this.instance_5 = new lib.blesk1_inv();
	this.instance_5.setTransform(412.8,264.4);

	this.instance_6 = new lib.krahmal_inv();
	this.instance_6.setTransform(-81,262.9);

	this.instance_7 = new lib.banka0();
	this.instance_7.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(44));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(44));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-180.7,650.8,525.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(229.6,5,0.771,0.771,-52.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.slime_cook1();
	this.instance_1.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.blesk1_inv();
	this.instance_2.setTransform(412.8,264.4);

	this.instance_3 = new lib.krahmal_inv();
	this.instance_3.setTransform(-81,262.9);

	this.instance_4 = new lib.banka0();
	this.instance_4.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 1
	this.instance_5 = new lib.plate();
	this.instance_5.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-180.7,650.8,525.2);
p.frameBounds = [rect];


(lib.anim_svetilnik14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(256.3,251.8,0.551,0.551,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.77,scaleY:0.77,rotation:-52.7,x:229.6,y:5},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.slime_cook1();
	this.instance_1.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 2
	this.instance_2 = new lib.blesk1_inv();
	this.instance_2.setTransform(412.8,264.4);

	this.instance_3 = new lib.krahmal_inv();
	this.instance_3.setTransform(-81,262.9);

	this.instance_4 = new lib.banka0();
	this.instance_4.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 1
	this.instance_5 = new lib.plate();
	this.instance_5.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-180.7,650.8,525.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.slime_cook1();
	this.instance.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.spoon_inv();
	this.instance_1.setTransform(260.9,269.9);

	this.instance_2 = new lib.blesk1_inv();
	this.instance_2.setTransform(412.8,264.4);

	this.instance_3 = new lib.krahmal_inv();
	this.instance_3.setTransform(-81,262.9);

	this.instance_4 = new lib.banka0();
	this.instance_4.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 1
	this.instance_5 = new lib.plate();
	this.instance_5.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-180.7,650.8,530.2);
p.frameBounds = [rect];


(lib.anim_svetilnik12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// Слой 4
	this.instance = new lib.color4_inv();
	this.instance.setTransform(131.5,-73.6,1.197,1.197,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(20).to({rotation:-30,x:353.5,y:-33.6,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_1 = new lib.kapla1();
	this.instance_1.setTransform(62.5,-56.6,0.571,0.571,0,0,0,0,-13.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1,scaleY:1},6).to({y:-2.6},5).to({scaleX:1.57,scaleY:0.67,y:7.4},2).to({_off:true},1).wait(16));

	// Слой 6
	this.instance_2 = new lib.kley2();
	this.instance_2.setTransform(62.5,21.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(13).to({_off:false},0).to({alpha:0.012},5).to({_off:true},1).wait(11));

	// Слой 7
	this.instance_3 = new lib.slime_cook1();
	this.instance_3.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(30));

	// Слой 2
	this.instance_4 = new lib.spoon_inv();
	this.instance_4.setTransform(260.9,269.9);

	this.instance_5 = new lib.blesk1_inv();
	this.instance_5.setTransform(412.8,264.4);

	this.instance_6 = new lib.krahmal_inv();
	this.instance_6.setTransform(-81,262.9);

	this.instance_7 = new lib.banka0();
	this.instance_7.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(30));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-180.7,650.8,530.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.color4_inv();
	this.instance.setTransform(131.5,-73.6,1.197,1.197,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.slime_cook1();
	this.instance_1.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.spoon_inv();
	this.instance_2.setTransform(260.9,269.9);

	this.instance_3 = new lib.blesk1_inv();
	this.instance_3.setTransform(412.8,264.4);

	this.instance_4 = new lib.krahmal_inv();
	this.instance_4.setTransform(-81,262.9);

	this.instance_5 = new lib.banka0();
	this.instance_5.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 1
	this.instance_6 = new lib.plate();
	this.instance_6.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-180.7,650.8,530.2);
p.frameBounds = [rect];


(lib.anim_svetilnik10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.color4_inv();
	this.instance.setTransform(152.8,263.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.2,scaleY:1.2,rotation:-105,x:131.5,y:-73.6},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.slime_cook1();
	this.instance_1.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 2
	this.instance_2 = new lib.spoon_inv();
	this.instance_2.setTransform(260.9,269.9);

	this.instance_3 = new lib.blesk1_inv();
	this.instance_3.setTransform(412.8,264.4);

	this.instance_4 = new lib.krahmal_inv();
	this.instance_4.setTransform(-81,262.9);

	this.instance_5 = new lib.banka0();
	this.instance_5.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 1
	this.instance_6 = new lib.plate();
	this.instance_6.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-180.7,650.8,530.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.slime_cook1();
	this.instance.setTransform(26.5,-23.5,0.804,0.804,-24.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.spoon_inv();
	this.instance_1.setTransform(260.9,269.9);

	this.instance_2 = new lib.blesk1_inv();
	this.instance_2.setTransform(412.8,264.4);

	this.instance_3 = new lib.color4_inv();
	this.instance_3.setTransform(152.8,263.4);

	this.instance_4 = new lib.krahmal_inv();
	this.instance_4.setTransform(-81,262.9);

	this.instance_5 = new lib.banka0();
	this.instance_5.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 1
	this.instance_6 = new lib.plate();
	this.instance_6.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-180.7,650.8,530.2);
p.frameBounds = [rect];


(lib.anim_svetilnik8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(256.3,251.8,0.551,0.551,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.77,scaleY:0.77,rotation:-52.7,x:145.6,y:26},9).to({rotation:-59.7,x:159.6,y:80},14).to({x:34.6},13).to({x:57.8,y:-34},13).to({x:188.8,y:-21},17).to({x:142.8,y:91.3},14).to({x:28.8,y:44.3},12).to({x:113.8,y:-61.7},17).to({scaleX:0.55,scaleY:0.55,rotation:-30,x:256.3,y:251.8},9).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.slime_cook1();
	this.instance_1.setTransform(26.5,-23.5,0.804,0.804);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({rotation:90,alpha:0.199},14).to({rotation:132.2,alpha:0.352},13).to({rotation:181.2,alpha:0.559},13).to({rotation:226.2,alpha:0.738},17).to({rotation:256.2,alpha:0.879},17).to({rotation:311.6,alpha:0.922},11).to({rotation:335.9,alpha:1},17).wait(9));

	// Слой 6
	this.instance_2 = new lib.pena1();
	this.instance_2.setTransform(15,-55,1,1,0,0,0,0,-48);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},111).wait(9));

	// Слой 5
	this.instance_3 = new lib.krahmal();
	this.instance_3.setTransform(33.4,-21,1.641,1.641);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:true},111).wait(9));

	// Слой 2
	this.instance_4 = new lib.blesk1_inv();
	this.instance_4.setTransform(412.8,264.4);

	this.instance_5 = new lib.color4_inv();
	this.instance_5.setTransform(152.8,263.4);

	this.instance_6 = new lib.krahmal_inv();
	this.instance_6.setTransform(-81,262.9);

	this.instance_7 = new lib.banka0();
	this.instance_7.setTransform(322.9,-31.5);

	this.instance_8 = new lib.spoon_inv();
	this.instance_8.setTransform(260.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_8}]},119).wait(1));

	// Слой 1
	this.instance_9 = new lib.plate();
	this.instance_9.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-177.3,650.8,521.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-157.5,-182,650.8,526.4), new cjs.Rectangle(-157.5,-187.3,650.8,531.7), new cjs.Rectangle(-157.5,-190.4,650.8,534.8), new cjs.Rectangle(-157.5,-191.7,650.8,536.2), new cjs.Rectangle(-157.5,-190.4,650.8,534.8), new cjs.Rectangle(-157.5,-187.2,650.8,531.6), new cjs.Rectangle(-157.5,-181.9,650.8,526.3), rect=new cjs.Rectangle(-157.5,-177.3,650.8,521.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-157.5,-178.9,650.8,523.3), new cjs.Rectangle(-157.5,-182.2,650.8,526.6), new cjs.Rectangle(-157.5,-185.1,650.8,529.5), new cjs.Rectangle(-157.5,-187.4,650.8,531.8), new cjs.Rectangle(-157.5,-189.3,650.8,533.7), new cjs.Rectangle(-157.5,-190.5,650.8,535), new cjs.Rectangle(-157.5,-191.6,650.8,536), new cjs.Rectangle(-157.5,-191.5,650.8,535.9), new cjs.Rectangle(-157.5,-190.9,650.8,535.3), new cjs.Rectangle(-157.5,-189.6,650.8,534), new cjs.Rectangle(-157.5,-187.6,650.8,532), new cjs.Rectangle(-157.5,-184.9,650.8,529.3), new cjs.Rectangle(-157.5,-181.5,650.8,525.9), new cjs.Rectangle(-157.5,-177.4,650.8,521.8), rect=new cjs.Rectangle(-157.5,-177.3,650.8,521.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-157.5,-178.6,650.8,523), new cjs.Rectangle(-157.5,-181.5,650.8,526), new cjs.Rectangle(-157.5,-183.8,650.8,528.3), new cjs.Rectangle(-157.5,-186.1,650.8,530.6), new cjs.Rectangle(-157.5,-187.8,650.8,532.2), new cjs.Rectangle(-157.5,-189.2,650.8,533.7), new cjs.Rectangle(-157.5,-190.4,650.8,534.8), new cjs.Rectangle(-157.5,-191.1,650.8,535.5), new cjs.Rectangle(-157.5,-191.5,650.8,535.9), new cjs.Rectangle(-157.5,-191.8,650.8,536.2), new cjs.Rectangle(-157.5,-191.3,650.8,535.7), new cjs.Rectangle(-157.5,-191,650.8,535.4), new cjs.Rectangle(-157.5,-190.4,650.8,534.8), new cjs.Rectangle(-157.5,-189.8,650.8,534.3), new cjs.Rectangle(-157.5,-188.9,650.8,533.3), new cjs.Rectangle(-157.5,-187.8,650.8,532.3), new cjs.Rectangle(-157.5,-186.8,650.8,531.2), new cjs.Rectangle(-157.5,-185.5,650.8,529.9), new cjs.Rectangle(-157.5,-184,650.8,528.5), new cjs.Rectangle(-157.5,-182.5,650.8,526.9), new cjs.Rectangle(-157.5,-180.8,650.8,525.2), new cjs.Rectangle(-157.5,-178.9,650.8,523.3), rect=new cjs.Rectangle(-157.5,-177.3,650.8,521.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-157.5,-177.4,650.8,521.8), new cjs.Rectangle(-157.5,-182.9,650.8,527.3), new cjs.Rectangle(-157.5,-186.9,650.8,531.3), new cjs.Rectangle(-157.5,-189.6,650.8,534.1), new cjs.Rectangle(-157.5,-191.5,650.8,535.9), rect=new cjs.Rectangle(-157.5,-191.4,650.8,535.8), rect, new cjs.Rectangle(-157.5,-191.5,650.8,535.9), new cjs.Rectangle(-157.5,-191.4,650.8,535.8), new cjs.Rectangle(-157.5,-191.1,650.8,535.6), new cjs.Rectangle(-157.5,-190.8,650.8,535.3), new cjs.Rectangle(-157.5,-190.3,650.8,534.8), new cjs.Rectangle(-157.5,-189.8,650.8,534.3), new cjs.Rectangle(-157.5,-189.2,650.8,533.7), new cjs.Rectangle(-157.5,-188.5,650.8,532.9), new cjs.Rectangle(-157.5,-187.6,650.8,532), new cjs.Rectangle(-157.5,-186.6,650.8,531.1), new cjs.Rectangle(-157.5,-185.7,650.8,530.1), new cjs.Rectangle(-157.5,-184.5,650.8,528.9), new cjs.Rectangle(-157.5,-183.2,650.8,527.6), new cjs.Rectangle(-157.5,-182,650.8,526.4), rect=new cjs.Rectangle(-157.5,-180.7,650.8,525.2), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-157.5,-180.7,650.8,530.2)];


(lib.anim_svetilnik7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 6
	this.instance = new lib.pena1();
	this.instance.setTransform(15,-55,1,1,0,0,0,0,-48);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 5
	this.instance_1 = new lib.krahmal();
	this.instance_1.setTransform(33.4,-21,1.641,1.641);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.spoon_inv();
	this.instance_2.setTransform(260.9,269.9);

	this.instance_3 = new lib.blesk1_inv();
	this.instance_3.setTransform(412.8,264.4);

	this.instance_4 = new lib.color4_inv();
	this.instance_4.setTransform(152.8,263.4);

	this.instance_5 = new lib.krahmal_inv();
	this.instance_5.setTransform(-81,262.9);

	this.instance_6 = new lib.banka0();
	this.instance_6.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-177.3,650.8,526.7);
p.frameBounds = [rect];


(lib.anim_svetilnik6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_41 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(41).call(this.frame_41).wait(1));

	// Слой 4
	this.instance = new lib.penna();
	this.instance.setTransform(64.9,243.6,0.536,0.536);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.76,scaleY:0.76,rotation:30,x:-59,y:47.1},9).wait(22).to({scaleX:0.56,scaleY:0.56,rotation:19.8,x:-246.9,y:0.1,alpha:0.012},9).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_1 = new lib.pena1();
	this.instance_1.setTransform(15,-55,0.291,0.291,0,0,0,0,-48.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(12).to({_off:false},0).to({regY:-48,scaleX:1,scaleY:1},19).wait(11));

	// Слой 5
	this.instance_2 = new lib.krahmal();
	this.instance_2.setTransform(33.4,-21,1.641,1.641);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(42));

	// Слой 2
	this.instance_3 = new lib.spoon_inv();
	this.instance_3.setTransform(260.9,269.9);

	this.instance_4 = new lib.blesk1_inv();
	this.instance_4.setTransform(412.8,264.4);

	this.instance_5 = new lib.color4_inv();
	this.instance_5.setTransform(152.8,263.4);

	this.instance_6 = new lib.krahmal_inv();
	this.instance_6.setTransform(-81,262.9);

	this.instance_7 = new lib.banka0();
	this.instance_7.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(42));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(42));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-177.3,650.8,526.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-164.7,-177.3,658.1,526.7), new cjs.Rectangle(-181.1,-177.3,674.5,526.7), new cjs.Rectangle(-197.9,-177.3,691.3,526.7), new cjs.Rectangle(-214.5,-177.3,707.9,526.7), new cjs.Rectangle(-231.5,-177.3,724.8,526.7), new cjs.Rectangle(-248.3,-177.3,741.6,526.7), new cjs.Rectangle(-265.4,-177.3,758.7,526.7), new cjs.Rectangle(-282.3,-177.3,775.7,526.7), new cjs.Rectangle(-299.7,-177.3,793.1,526.7), new cjs.Rectangle(-157.5,-177.3,650.8,526.7)];


(lib.anim_svetilnik5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 5
	this.instance = new lib.krahmal();
	this.instance.setTransform(33.4,-21,1.641,1.641);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.spoon_inv();
	this.instance_1.setTransform(260.9,269.9);

	this.instance_2 = new lib.blesk1_inv();
	this.instance_2.setTransform(412.8,264.4);

	this.instance_3 = new lib.color4_inv();
	this.instance_3.setTransform(152.8,263.4);

	this.instance_4 = new lib.pena_inv();
	this.instance_4.setTransform(54.9,266.9);

	this.instance_5 = new lib.krahmal_inv();
	this.instance_5.setTransform(-81,262.9);

	this.instance_6 = new lib.banka0();
	this.instance_6.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 1
	this.instance_7 = new lib.plate();
	this.instance_7.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-177.3,650.8,526.7);
p.frameBounds = [rect];


(lib.anim_svetilnik4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_82 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(82).call(this.frame_82).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(229.6,5,0.771,0.771,-52.7);

	this.instance_1 = new lib.spoon2();
	this.instance_1.setTransform(3.6,187,0.557,0.557,-127.7);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.56,scaleY:0.56,rotation:-127.7,x:3.6,y:187},11).to({_off:true},1).wait(12).to({_off:false,scaleX:0.73,scaleY:0.73,rotation:-97.7,x:110.6,y:-21},1).to({scaleX:0.56,scaleY:0.56,rotation:-127.7,x:3.6,y:187},12).to({_off:true},1).wait(12).to({_off:false,scaleX:0.73,scaleY:0.73,rotation:-97.7,x:110.6,y:-21},1).to({scaleX:0.56,scaleY:0.56,rotation:-127.7,x:3.6,y:187},12).to({_off:true},1).wait(12).to({_off:false,scaleX:0.73,scaleY:0.73,rotation:-97.7,x:110.6,y:-21},1).to({scaleX:0.55,scaleY:0.55,rotation:-30,x:256.3,y:251.8},4).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(11).to({_off:false},1).to({scaleX:0.73,scaleY:0.73,rotation:-97.7,x:110.6,y:-21},12).to({_off:true},1).wait(12).to({_off:false,scaleX:0.56,scaleY:0.56,rotation:-127.7,x:3.6,y:187},1).to({scaleX:0.73,scaleY:0.73,rotation:-97.7,x:110.6,y:-21},12).to({_off:true},1).wait(12).to({_off:false,scaleX:0.56,scaleY:0.56,rotation:-127.7,x:3.6,y:187},1).to({scaleX:0.73,scaleY:0.73,rotation:-97.7,x:110.6,y:-21},12).to({_off:true},1).wait(6));

	// Слой 5
	this.instance_2 = new lib.krahmal();
	this.instance_2.setTransform(26.4,-12);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(25).to({_off:false},0).wait(26).to({scaleX:1.33,scaleY:1.33},0).wait(26).to({scaleX:1.64,scaleY:1.64,x:33.4,y:-21},0).wait(6));

	// Слой 2
	this.instance_3 = new lib.blesk1_inv();
	this.instance_3.setTransform(412.8,264.4);

	this.instance_4 = new lib.color4_inv();
	this.instance_4.setTransform(152.8,263.4);

	this.instance_5 = new lib.pena_inv();
	this.instance_5.setTransform(54.9,266.9);

	this.instance_6 = new lib.krahmal_inv();
	this.instance_6.setTransform(-81,262.9);

	this.instance_7 = new lib.banka0();
	this.instance_7.setTransform(322.9,-31.5);

	this.instance_8 = new lib.spoon_inv();
	this.instance_8.setTransform(260.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_8}]},82).wait(1));

	// Слой 1
	this.instance_9 = new lib.plate();
	this.instance_9.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(83));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-177.3,650.8,521.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-157.5,-177.3,650.8,526.7)];


(lib.anim_svetilnik3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(229.6,5,0.771,0.771,-52.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.blesk1_inv();
	this.instance_1.setTransform(412.8,264.4);

	this.instance_2 = new lib.color4_inv();
	this.instance_2.setTransform(152.8,263.4);

	this.instance_3 = new lib.pena_inv();
	this.instance_3.setTransform(54.9,266.9);

	this.instance_4 = new lib.krahmal_inv();
	this.instance_4.setTransform(-81,262.9);

	this.instance_5 = new lib.banka0();
	this.instance_5.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 1
	this.instance_6 = new lib.plate();
	this.instance_6.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-177.3,650.8,521.7);
p.frameBounds = [rect];


(lib.anim_svetilnik2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(256.3,251.8,0.551,0.551,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.77,scaleY:0.77,rotation:-52.7,x:229.6,y:5},9).wait(1));

	// Слой 2
	this.instance_1 = new lib.blesk1_inv();
	this.instance_1.setTransform(412.8,264.4);

	this.instance_2 = new lib.color4_inv();
	this.instance_2.setTransform(152.8,263.4);

	this.instance_3 = new lib.pena_inv();
	this.instance_3.setTransform(54.9,266.9);

	this.instance_4 = new lib.krahmal_inv();
	this.instance_4.setTransform(-81,262.9);

	this.instance_5 = new lib.banka0();
	this.instance_5.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 1
	this.instance_6 = new lib.plate();
	this.instance_6.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-177.3,650.8,521.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_svetilnik1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.spoon_inv();
	this.instance.setTransform(260.9,269.9);

	this.instance_1 = new lib.blesk1_inv();
	this.instance_1.setTransform(412.8,264.4);

	this.instance_2 = new lib.color4_inv();
	this.instance_2.setTransform(152.8,263.4);

	this.instance_3 = new lib.pena_inv();
	this.instance_3.setTransform(54.9,266.9);

	this.instance_4 = new lib.krahmal_inv();
	this.instance_4.setTransform(-81,262.9);

	this.instance_5 = new lib.banka0();
	this.instance_5.setTransform(322.9,-31.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_6 = new lib.plate();
	this.instance_6.setTransform(32,-14,0.782,0.782);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-157.5,-177.3,650.8,526.7);
p.frameBounds = [rect];


(lib.anim_pryanik51 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_34 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(34).call(this.frame_34).wait(1));

	// Слой 6
	this.instance = new lib.cookie_decor_0_2();
	this.instance.setTransform(197.5,-35.3,1.16,1.16);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({_off:false},0).to({x:159.5,y:-28.3,alpha:1},9).wait(12));

	// Слой 5
	this.instance_1 = new lib.cookie_decor_0_1();
	this.instance_1.setTransform(202.5,-44.1,1.16,1.16);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(5).to({_off:false},0).to({x:159.5,y:-28.3,alpha:1},7).wait(23));

	// Слой 11
	this.instance_2 = new lib.plate2();
	this.instance_2.setTransform(315.9,-89,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:-30,x:262.9,y:-118},5).to({x:250.9},3).to({x:270.9,y:-125},3).to({x:250.9,y:-118},3).to({x:270.9,y:-125},3).to({x:250.9,y:-118},3).to({x:270.9,y:-125},3).to({x:403.9,y:-85,alpha:0.012},10).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_3 = new lib.cookie_uzor_0();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(35));

	// Слой 4
	this.instance_4 = new lib.cookie_glazur_0();
	this.instance_4.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(35));

	// Слой 8
	this.instance_5 = new lib.cookie_base();
	this.instance_5.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(35));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,379.2,358.8);
p.frameBounds = [rect, new cjs.Rectangle(13.8,-207.3,376,358.8), new cjs.Rectangle(13.8,-207.3,372,358.8), new cjs.Rectangle(13.8,-207.3,367.1,358.8), new cjs.Rectangle(13.8,-213.6,361.1,365), new cjs.Rectangle(13.8,-223.1,354.3,374.6), new cjs.Rectangle(13.8,-222.9,350.2,374.3), new cjs.Rectangle(13.8,-222.9,346.2,374.3), new cjs.Rectangle(13.8,-223.1,342.3,374.6), new cjs.Rectangle(13.8,-225.2,348.8,376.7), new cjs.Rectangle(13.8,-227.5,355.5,379), new cjs.Rectangle(13.8,-230.1,362.3,381.6), new cjs.Rectangle(13.8,-227.5,355.5,379), new cjs.Rectangle(13.8,-225.2,348.8,376.7), new cjs.Rectangle(13.8,-223.1,342.3,374.6), new cjs.Rectangle(13.8,-225.2,348.8,376.7), new cjs.Rectangle(13.8,-227.5,355.5,379), new cjs.Rectangle(13.8,-230.1,362.3,381.6), new cjs.Rectangle(13.8,-227.5,355.5,379), new cjs.Rectangle(13.8,-225.2,348.8,376.7), new cjs.Rectangle(13.8,-223.1,342.3,374.6), new cjs.Rectangle(13.8,-225.2,348.8,376.7), new cjs.Rectangle(13.8,-227.5,355.5,379), new cjs.Rectangle(13.8,-230.1,362.3,381.6), new cjs.Rectangle(13.8,-225.9,375.5,377.3), new cjs.Rectangle(13.8,-221.9,388.8,373.3), new cjs.Rectangle(13.8,-217.9,402.1,369.3), new cjs.Rectangle(13.8,-213.9,415.4,365.3), new cjs.Rectangle(13.8,-209.9,428.7,361.3), new cjs.Rectangle(13.8,-207.3,442,358.8), new cjs.Rectangle(13.8,-207.3,455.3,358.8), new cjs.Rectangle(13.8,-207.3,468.6,358.8), new cjs.Rectangle(13.8,-207.3,481.9,358.8), new cjs.Rectangle(13.8,-207.3,495.3,358.8), new cjs.Rectangle(13.8,-207.3,291.5,358.8)];


(lib.anim_pryanik50 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.plate2();
	this.instance.setTransform(315.9,-89,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.cookie_uzor_0();
	this.instance_1.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 4
	this.instance_2 = new lib.cookie_glazur_0();
	this.instance_2.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.cookie_base();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,379.2,358.8);
p.frameBounds = [rect];


(lib.anim_pryanik49 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 11
	this.instance = new lib.plate2();
	this.instance.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:315.9,y:-89},9).wait(1));

	// Слой 2
	this.instance_1 = new lib.cookie_uzor_0();
	this.instance_1.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 4
	this.instance_2 = new lib.cookie_glazur_0();
	this.instance_2.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 8
	this.instance_3 = new lib.cookie_base();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,416.2,544.3);
p.frameBounds = [rect, new cjs.Rectangle(13.8,-207.3,412,505.5), new cjs.Rectangle(13.8,-207.3,407.9,466.7), new cjs.Rectangle(13.8,-207.3,403.8,428), new cjs.Rectangle(13.8,-207.3,399.7,389.2), new cjs.Rectangle(13.8,-207.3,395.6,358.8), new cjs.Rectangle(13.8,-207.3,391.5,358.8), new cjs.Rectangle(13.8,-207.3,387.3,358.8), new cjs.Rectangle(13.8,-207.3,383.2,358.8), new cjs.Rectangle(13.8,-207.3,379.2,358.8)];


(lib.anim_pryanik48 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.plate2();
	this.instance.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.cookie_uzor_0();
	this.instance_1.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 4
	this.instance_2 = new lib.cookie_glazur_0();
	this.instance_2.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.cookie_base();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,416.2,544.3);
p.frameBounds = [rect];


(lib.anim_pryanik47 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_159 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(159).call(this.frame_159).wait(1));

	// Слой 10
	this.instance = new lib.glazur2();
	this.instance.setTransform(246,35.7,0.628,0.628);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:8.7},3).to({x:260,y:18.7},3).to({x:235,y:-33.3},9).to({x:170,y:-28.3},7).to({x:233,y:-34.3},7).to({x:321,y:-57.3},6).to({y:-25.3},4).to({x:204,y:-91.3},11).to({x:188,y:-66.3},5).to({x:293,y:-128.3},12).to({x:305,y:-97.3},4).to({x:198,y:-141.3},13).to({y:-127.3},5).to({x:269,y:-170.3},14).to({x:283,y:-153.3},3).to({x:260,y:-159.3},5).to({x:205,y:-187.3},8).to({y:-172.3},3).to({x:268,y:-224.3},9).to({x:275,y:-200.3},3).to({x:219,y:-234.3},8).to({x:215,y:-221.3},2).to({x:252,y:-254.3},5).to({x:231},4).to({x:391,y:-144.3,alpha:0.012},5).to({_off:true},1).wait(1));

	// Слой 11
	this.instance_1 = new lib.plate2();
	this.instance_1.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(160));

	// Слой 2
	this.instance_2 = new lib.cookie_uzor_0();
	this.instance_2.setTransform(159.5,-28.3,1.16,1.16);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({alpha:1},159).wait(1));

	// Слой 4
	this.instance_3 = new lib.cookie_glazur_0();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(160));

	// Слой 8
	this.instance_4 = new lib.cookie_base();
	this.instance_4.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(160));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,416.2,544.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(13.8,-212.2,416.2,549.2), new cjs.Rectangle(13.8,-217.4,416.2,554.4), new cjs.Rectangle(13.8,-222.5,416.2,559.5), new cjs.Rectangle(13.8,-214.8,416.2,551.8), rect=new cjs.Rectangle(13.8,-207.3,416.2,544.3), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(13.8,-208.4,416.2,545.4), new cjs.Rectangle(13.8,-211.8,416.2,548.8), new cjs.Rectangle(13.8,-215.2,416.2,552.2), new cjs.Rectangle(13.8,-218.6,416.2,555.6), new cjs.Rectangle(13.8,-221.9,416.2,558.9), new cjs.Rectangle(13.8,-225.3,416.2,562.3), new cjs.Rectangle(13.8,-228.7,416.2,565.7), new cjs.Rectangle(13.8,-232.1,416.2,569.1), new cjs.Rectangle(13.8,-235.5,416.2,572.5), new cjs.Rectangle(13.8,-232.7,416.2,569.7), new cjs.Rectangle(13.8,-229.9,416.2,566.9), new cjs.Rectangle(13.8,-227.1,416.2,564.1), new cjs.Rectangle(13.8,-224.3,416.2,561.3), new cjs.Rectangle(13.8,-221.5,416.2,558.5), new cjs.Rectangle(13.8,-224.6,416.2,561.6), new cjs.Rectangle(13.8,-227.7,416.2,564.7), new cjs.Rectangle(13.8,-230.7,416.2,567.7), new cjs.Rectangle(13.8,-233.8,416.2,570.8), new cjs.Rectangle(13.8,-236.9,416.2,573.9), new cjs.Rectangle(13.8,-240,416.2,577), new cjs.Rectangle(13.8,-243,416.2,580), new cjs.Rectangle(13.8,-246.1,416.2,583.1), new cjs.Rectangle(13.8,-249.2,416.2,586.2), new cjs.Rectangle(13.8,-252.2,416.2,589.2), new cjs.Rectangle(13.8,-255.3,416.2,592.3), new cjs.Rectangle(13.8,-258.4,416.2,595.3), new cjs.Rectangle(13.8,-261.5,416.2,598.5), new cjs.Rectangle(13.8,-264.5,416.2,601.5), new cjs.Rectangle(13.8,-258.8,416.2,595.8), new cjs.Rectangle(13.8,-253.1,416.2,590.1), new cjs.Rectangle(13.8,-247.5,416.2,584.5), new cjs.Rectangle(13.8,-248.7,416.2,585.7), new cjs.Rectangle(13.8,-249.9,416.2,586.9), new cjs.Rectangle(13.8,-251.1,416.2,588.1), new cjs.Rectangle(13.8,-252.3,416.2,589.3), new cjs.Rectangle(13.8,-253.5,416.2,590.5), new cjs.Rectangle(13.8,-257,416.2,594), new cjs.Rectangle(13.8,-260.5,416.2,597.5), new cjs.Rectangle(13.8,-264,416.2,601), new cjs.Rectangle(13.8,-267.5,416.2,604.5), new cjs.Rectangle(13.8,-271,416.2,608), new cjs.Rectangle(13.8,-274.5,416.2,611.5), new cjs.Rectangle(13.8,-278,416.2,615), new cjs.Rectangle(13.8,-281.5,416.2,618.5), new cjs.Rectangle(13.8,-276.5,416.2,613.5), new cjs.Rectangle(13.8,-271.5,416.2,608.5), new cjs.Rectangle(13.8,-266.5,416.2,603.5), new cjs.Rectangle(13.8,-272.3,416.2,609.3), new cjs.Rectangle(13.8,-278,416.2,615), new cjs.Rectangle(13.8,-283.8,416.2,620.8), new cjs.Rectangle(13.8,-289.6,416.2,626.6), new cjs.Rectangle(13.8,-295.4,416.2,632.3), new cjs.Rectangle(13.8,-301.1,416.2,638.1), new cjs.Rectangle(13.8,-306.9,416.2,643.9), new cjs.Rectangle(13.8,-312.7,416.2,649.7), new cjs.Rectangle(13.8,-318.5,416.2,655.5), new cjs.Rectangle(13.8,-310.5,416.2,647.5), new cjs.Rectangle(13.8,-302.5,416.2,639.5), new cjs.Rectangle(13.8,-294.5,416.2,631.5), new cjs.Rectangle(13.8,-298.7,416.2,635.7), new cjs.Rectangle(13.8,-303,416.2,640), new cjs.Rectangle(13.8,-307.2,416.2,644.2), new cjs.Rectangle(13.8,-311.5,416.2,648.5), new cjs.Rectangle(13.8,-315.7,416.2,652.7), new cjs.Rectangle(13.8,-320,416.2,657), new cjs.Rectangle(13.8,-324.2,416.2,661.2), new cjs.Rectangle(13.8,-328.5,416.2,665.5), new cjs.Rectangle(13.8,-322,416.2,659), new cjs.Rectangle(13.8,-315.5,416.2,652.5), new cjs.Rectangle(13.8,-322.1,416.2,659.1), new cjs.Rectangle(13.8,-328.7,416.2,665.7), new cjs.Rectangle(13.8,-335.3,416.2,672.3), new cjs.Rectangle(13.8,-341.9,416.2,678.9), rect=new cjs.Rectangle(13.8,-348.5,416.2,685.5), rect, rect, rect, rect, new cjs.Rectangle(13.8,-326.5,416.2,663.5), new cjs.Rectangle(13.8,-304.5,416.2,641.5), new cjs.Rectangle(13.8,-282.5,416.2,619.5), new cjs.Rectangle(13.8,-260.5,439.4,597.5), new cjs.Rectangle(13.8,-238.5,471.5,575.5), new cjs.Rectangle(13.8,-207.3,416.2,544.3)];


(lib.anim_pryanik46 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 10
	this.instance = new lib.glazur2();
	this.instance.setTransform(139,266.7,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.63,scaleY:0.63,x:246,y:35.7},9).wait(1));

	// Слой 11
	this.instance_1 = new lib.plate2();
	this.instance_1.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 4
	this.instance_2 = new lib.cookie_glazur_0();
	this.instance_2.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 8
	this.instance_3 = new lib.cookie_base();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,416.2,553.3);
p.frameBounds = [rect, rect=new cjs.Rectangle(13.8,-207.3,416.2,544.3), rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik45 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.plate2();
	this.instance.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.glazur2();
	this.instance_1.setTransform(139,266.7,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 4
	this.instance_2 = new lib.cookie_glazur_0();
	this.instance_2.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.cookie_base();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,416.2,553.3);
p.frameBounds = [rect];


(lib.anim_pryanik44 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_105 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(105).call(this.frame_105).wait(1));

	// Слой 2
	this.instance = new lib.glazur3();
	this.instance.setTransform(263.6,39.4,0.669,0.669);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:244.6,y:19.4},4).to({x:351.6,y:-7.6},8).to({x:186.6,y:-28.6},11).to({x:290.6,y:-82.6},15).to({x:171.6,y:-103.6},13).to({x:272.6,y:-140.6},17).to({x:214.6,y:-184.6},18).to({x:274.6,y:-229.6},10).to({x:248.6,y:-261.6},3).to({rotation:60,x:376.6,y:-200.6,alpha:0.012},5).to({_off:true},1).wait(1));

	// Слой 11
	this.instance_1 = new lib.plate2();
	this.instance_1.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(106));

	// Слой 10
	this.instance_2 = new lib.glazur2();
	this.instance_2.setTransform(139,266.7,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(106));

	// Слой 4
	this.instance_3 = new lib.cookie_glazur_0();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({alpha:1},99).wait(7));

	// Слой 5
	this.instance_4 = new lib.cookie_glazur_contur();
	this.instance_4.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({_off:true},99).wait(7));

	// Слой 8
	this.instance_5 = new lib.cookie_base();
	this.instance_5.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(106));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,416.2,553.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(13.8,-207.3,424.8,553.3), new cjs.Rectangle(13.8,-207.3,438.2,553.3), new cjs.Rectangle(13.8,-207.3,423.1,553.3), rect=new cjs.Rectangle(13.8,-207.3,416.2,553.3), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(13.8,-208.2,416.2,554.2), new cjs.Rectangle(13.8,-210.4,416.2,556.4), new cjs.Rectangle(13.8,-212.6,416.2,558.6), new cjs.Rectangle(13.8,-214.8,416.2,560.8), new cjs.Rectangle(13.8,-216.9,416.2,562.9), new cjs.Rectangle(13.8,-219.1,416.2,565.1), new cjs.Rectangle(13.8,-221.3,416.2,567.3), new cjs.Rectangle(13.8,-223.5,416.2,569.5), new cjs.Rectangle(13.8,-225.6,416.2,571.6), new cjs.Rectangle(13.8,-227.8,416.2,573.8), new cjs.Rectangle(13.8,-230,416.2,576), new cjs.Rectangle(13.8,-232.2,416.2,578.2), new cjs.Rectangle(13.8,-234.3,416.2,580.3), new cjs.Rectangle(13.8,-236.5,416.2,582.5), new cjs.Rectangle(13.8,-238.7,416.2,584.7), new cjs.Rectangle(13.8,-240.9,416.2,586.9), new cjs.Rectangle(13.8,-243.3,416.2,589.3), new cjs.Rectangle(13.8,-245.8,416.2,591.8), new cjs.Rectangle(13.8,-248.2,416.2,594.2), new cjs.Rectangle(13.8,-250.7,416.2,596.7), new cjs.Rectangle(13.8,-253.1,416.2,599.1), new cjs.Rectangle(13.8,-255.5,416.2,601.5), new cjs.Rectangle(13.8,-258,416.2,604), new cjs.Rectangle(13.8,-260.4,416.2,606.4), new cjs.Rectangle(13.8,-262.9,416.2,608.8), new cjs.Rectangle(13.8,-265.3,416.2,611.3), new cjs.Rectangle(13.8,-267.8,416.2,613.8), new cjs.Rectangle(13.8,-270.2,416.2,616.2), new cjs.Rectangle(13.8,-272.7,416.2,618.7), new cjs.Rectangle(13.8,-275.1,416.2,621.1), new cjs.Rectangle(13.8,-277.5,416.2,623.5), new cjs.Rectangle(13.8,-280,416.2,626), new cjs.Rectangle(13.8,-282.4,416.2,628.4), new cjs.Rectangle(13.8,-284.9,416.2,630.9), new cjs.Rectangle(13.8,-289.3,416.2,635.3), new cjs.Rectangle(13.8,-293.8,416.2,639.8), new cjs.Rectangle(13.8,-298.3,416.2,644.3), new cjs.Rectangle(13.8,-302.8,416.2,648.8), new cjs.Rectangle(13.8,-307.3,416.2,653.3), new cjs.Rectangle(13.8,-311.8,416.2,657.8), new cjs.Rectangle(13.8,-316.3,416.2,662.3), new cjs.Rectangle(13.8,-320.8,416.2,666.8), new cjs.Rectangle(13.8,-325.3,416.2,671.3), new cjs.Rectangle(13.8,-329.9,416.2,675.9), new cjs.Rectangle(13.8,-340.5,416.2,686.5), new cjs.Rectangle(13.8,-351.2,416.2,697.2), new cjs.Rectangle(13.8,-361.9,416.2,707.9), new cjs.Rectangle(13.8,-368,416.2,714), new cjs.Rectangle(13.8,-369.3,418.2,715.3), new cjs.Rectangle(13.8,-364.9,451.6,710.8), new cjs.Rectangle(13.8,-354.1,478.8,700.1), new cjs.Rectangle(13.8,-337.7,500,683.7), new cjs.Rectangle(13.8,-207.3,416.2,553.3)];


(lib.anim_pryanik43 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.glazur3();
	this.instance.setTransform(263.6,39.4,0.669,0.669);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 11
	this.instance_1 = new lib.plate2();
	this.instance_1.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 10
	this.instance_2 = new lib.glazur2();
	this.instance_2.setTransform(139,266.7,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.cookie_glazur_contur();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.cookie_base();
	this.instance_4.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,416.2,553.3);
p.frameBounds = [rect];


(lib.anim_pryanik42 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// Слой 2
	this.instance = new lib.glazur3();
	this.instance.setTransform(271.6,43.4,0.669,0.669);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:275.6,y:15.4},4).to({x:377.6,y:1.4},7).to({x:321.6,y:-65.6},9).to({y:-88.6},4).to({x:352.6,y:-102.6},4).to({x:293.6,y:-163.6},7).to({x:294.6,y:-190.6},2).to({x:327.6,y:-199.6},4).to({x:245.6,y:-283.6},7).to({x:167.6,y:-195.6},7).to({x:200.6,y:-190.6},4).to({x:204.6,y:-159.6},3).to({x:149.6,y:-97.6},6).to({x:181.6,y:-89.6},4).to({x:186.6,y:-62.6},3).to({x:128.6,y:5.4},8).to({x:238.6,y:15.4},8).to({x:247.6,y:21.4},3).to({y:39.4},3).to({x:263.6},2).wait(1));

	// Слой 11
	this.instance_1 = new lib.plate2();
	this.instance_1.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// Слой 10
	this.instance_2 = new lib.glazur2();
	this.instance_2.setTransform(139,266.7,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// Слой 5
	this.instance_3 = new lib.cookie_glazur_contur();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({alpha:1},99).wait(1));

	// Слой 8
	this.instance_4 = new lib.cookie_base();
	this.instance_4.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(13.8,-207.3,416.2,553.3);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(13.8,-207.3,420.4,553.3), new cjs.Rectangle(13.8,-207.3,435,553.3), new cjs.Rectangle(13.8,-207.3,449.6,553.3), new cjs.Rectangle(13.8,-207.3,464.2,553.3), new cjs.Rectangle(13.8,-207.3,457.9,553.3), new cjs.Rectangle(13.8,-207.3,451.7,553.3), new cjs.Rectangle(13.8,-207.3,445.5,553.3), new cjs.Rectangle(13.8,-207.3,439.2,553.3), new cjs.Rectangle(13.8,-207.3,433,553.3), new cjs.Rectangle(13.8,-207.3,426.8,553.3), new cjs.Rectangle(13.8,-207.3,420.6,553.3), rect=new cjs.Rectangle(13.8,-207.3,416.2,553.3), rect, rect, rect, rect, rect, rect, new cjs.Rectangle(13.8,-207.3,423.6,553.3), new cjs.Rectangle(13.8,-207.3,431.4,553.3), new cjs.Rectangle(13.8,-207.3,439.2,553.3), new cjs.Rectangle(13.8,-211.6,430.7,557.6), new cjs.Rectangle(13.8,-220.3,422.3,566.3), new cjs.Rectangle(13.8,-229,416.2,575), new cjs.Rectangle(13.8,-237.7,416.2,583.7), new cjs.Rectangle(13.8,-246.4,416.2,592.4), new cjs.Rectangle(13.8,-255.2,416.2,601.2), new cjs.Rectangle(13.8,-264,416.2,610), new cjs.Rectangle(13.8,-277.4,416.2,623.4), new cjs.Rectangle(13.8,-291,416.2,637), new cjs.Rectangle(13.8,-293.2,416.2,639.2), new cjs.Rectangle(13.8,-295.4,416.2,641.4), new cjs.Rectangle(13.8,-297.7,416.2,643.7), new cjs.Rectangle(13.8,-300,416.2,646), new cjs.Rectangle(13.8,-311.9,416.2,657.8), new cjs.Rectangle(13.8,-323.9,416.2,669.8), new cjs.Rectangle(13.8,-335.9,416.2,681.8), new cjs.Rectangle(13.8,-347.9,416.2,693.8), new cjs.Rectangle(13.8,-359.9,416.2,705.8), new cjs.Rectangle(13.8,-371.9,416.2,717.8), new cjs.Rectangle(13.8,-384,416.2,730), new cjs.Rectangle(13.8,-371.3,416.2,717.3), new cjs.Rectangle(13.8,-358.7,416.2,704.7), new cjs.Rectangle(13.8,-346.2,416.2,692.2), new cjs.Rectangle(13.8,-333.6,416.2,679.6), new cjs.Rectangle(13.8,-321,416.2,667), new cjs.Rectangle(13.8,-308.4,416.2,654.4), new cjs.Rectangle(13.8,-296,416.2,642), new cjs.Rectangle(13.8,-294.6,416.2,640.6), new cjs.Rectangle(13.8,-293.4,416.2,639.3), new cjs.Rectangle(13.8,-292.1,416.2,638.1), new cjs.Rectangle(13.8,-291,416.2,637), new cjs.Rectangle(13.8,-280.6,416.2,626.6), new cjs.Rectangle(13.8,-270.3,416.2,616.3), new cjs.Rectangle(13.8,-260,416.2,606), new cjs.Rectangle(13.8,-249.5,416.2,595.5), new cjs.Rectangle(13.8,-239.2,416.2,585.2), new cjs.Rectangle(13.8,-228.9,416.2,574.9), new cjs.Rectangle(13.8,-218.5,416.2,564.5), new cjs.Rectangle(13.8,-208.2,416.2,554.2), rect=new cjs.Rectangle(13.8,-207.3,416.2,553.3), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik41 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 2
	this.instance = new lib.glazur3();
	this.instance.setTransform(-56.4,261.3,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.67,scaleY:0.67,x:271.6,y:43.4},9).wait(1));

	// Слой 11
	this.instance_1 = new lib.plate2();
	this.instance_1.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 10
	this.instance_2 = new lib.glazur2();
	this.instance_2.setTransform(139,266.7,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 8
	this.instance_3 = new lib.cookie_base();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135.7,-207.3,565.6,553.3);
p.frameBounds = [rect, new cjs.Rectangle(-101.6,-207.3,531.5,553.3), new cjs.Rectangle(-67.5,-207.3,497.4,553.3), new cjs.Rectangle(-33.4,-207.3,463.4,553.3), new cjs.Rectangle(0.6,-207.3,429.3,553.3), rect=new cjs.Rectangle(13.8,-207.3,416.2,553.3), rect, rect, rect, rect];


(lib.anim_pryanik40 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.plate2();
	this.instance.setTransform(352.9,260,0.616,0.616);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.glazur2();
	this.instance_1.setTransform(139,266.7,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.glazur3();
	this.instance_2.setTransform(-56.4,261.3,0.529,0.529);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.cookie_base();
	this.instance_3.setTransform(159.5,-28.3,1.16,1.16);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135.7,-207.3,565.6,553.3);
p.frameBounds = [rect];


(lib.anim_pryanik39 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 11
	this.instance = new lib.plate2();
	this.instance.setTransform(352.9,439.9,0.616,0.616);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(7).to({_off:false},0).to({y:260,alpha:1},7).wait(1));

	// Слой 10
	this.instance_1 = new lib.glazur2();
	this.instance_1.setTransform(139,446.6,0.529,0.529);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(7).to({_off:false},0).to({y:266.7,alpha:1},7).wait(1));

	// Слой 2
	this.instance_2 = new lib.glazur3();
	this.instance_2.setTransform(-56.4,441.3,0.529,0.529);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(7).to({_off:false},0).to({y:261.3,alpha:1},7).wait(1));

	// Слой 5
	this.instance_3 = new lib.cookie_base();
	this.instance_3.setTransform(307.5,-44.3,0.515,0.515);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({y:-360.2,alpha:0.012},11).to({_off:true},1).wait(3));

	// Слой 4
	this.instance_4 = new lib.cookie_base();
	this.instance_4.setTransform(11.5,-44.3,0.515,0.515);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({y:-360.2,alpha:0.012},11).to({_off:true},1).wait(3));

	// Слой 8
	this.instance_5 = new lib.cookie_base();
	this.instance_5.setTransform(159.5,-44.3,0.515,0.515);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({scaleX:1.16,scaleY:1.16,y:-28.3},14).wait(1));

	// Слой 9
	this.instance_6 = new lib.protiven();
	this.instance_6.setTransform(157.5,-37.5,1.383,1.383);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({y:-353.4,alpha:0.012},11).to({_off:true},1).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-119.1,-204.9,553.3,334.7);
p.frameBounds = [rect, new cjs.Rectangle(-119.1,-233.5,553.3,334.8), new cjs.Rectangle(-119.1,-262.3,553.3,334.8), new cjs.Rectangle(-119.1,-291,553.3,351.4), new cjs.Rectangle(-119.1,-319.7,553.3,388.3), new cjs.Rectangle(-119.1,-348.4,553.3,425.3), new cjs.Rectangle(-119.1,-377.1,553.3,462.3), new cjs.Rectangle(-135.7,-405.9,569.9,931.8), new cjs.Rectangle(-135.7,-434.6,569.9,934.8), new cjs.Rectangle(-135.7,-463.3,569.9,937.8), new cjs.Rectangle(-135.7,-492,569.9,940.9), new cjs.Rectangle(-135.7,-520.8,569.8,943.9), new cjs.Rectangle(-135.7,-195.4,565.6,592.8), new cjs.Rectangle(-135.7,-201.3,565.6,573), new cjs.Rectangle(-135.7,-207.3,565.6,553.3)];


(lib.anim_pryanik38 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 5
	this.instance = new lib.cookie_base();
	this.instance.setTransform(307.5,-44.3,0.515,0.515);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.cookie_base();
	this.instance_1.setTransform(11.5,-44.3,0.515,0.515);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.cookie_base();
	this.instance_2.setTransform(159.5,-44.3,0.515,0.515);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 9
	this.instance_3 = new lib.protiven();
	this.instance_3.setTransform(157.5,-37.5,1.383,1.383);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-119.1,-204.9,553.3,334.7);
p.frameBounds = [rect];


(lib.anim_pryanik35 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.plita3();
	this.instance.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.protiven2();
	this.instance_1.setTransform(184.9,58,0.657,0.657);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 9
	this.instance_2 = new lib.plita2();
	this.instance_2.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.1,-232.1,452.1,396.4);
p.frameBounds = [rect];


(lib.anim_pryanik34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 4
	this.instance = new lib.plita3();
	this.instance.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(70));

	// Слой 2
	this.instance_1 = new lib.protiven2();
	this.instance_1.setTransform(184.9,58,0.657,0.657);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},68).wait(2));

	// Слой 8
	this.instance_2 = new lib.protiven1();
	this.instance_2.setTransform(184.9,58,0.657,0.657);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},68).wait(2));

	// Слой 9
	this.instance_3 = new lib.plita2();
	this.instance_3.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(70));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.1,-232.1,452.1,396.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.plita4();
	this.instance.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 8
	this.instance_1 = new lib.protiven1();
	this.instance_1.setTransform(184.9,58,0.657,0.657);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 9
	this.instance_2 = new lib.plita1();
	this.instance_2.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.1,-232.1,452.1,396.4);
p.frameBounds = [rect];


(lib.anim_pryanik32_0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.plita4();
	this.instance.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 8
	this.instance_1 = new lib.protiven1();
	this.instance_1.setTransform(184.9,58,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 9
	this.instance_2 = new lib.plita1();
	this.instance_2.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.1,-232.1,452.1,396.4);
p.frameBounds = [rect];


(lib.anim_pryanik32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 4
	this.instance = new lib.plita4();
	this.instance.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(15));

	// Слой 8
	this.instance_1 = new lib.protiven1();
	this.instance_1.setTransform(184.9,58,0.815,0.815);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.66,scaleY:0.66},14).wait(1));

	// Слой 9
	this.instance_2 = new lib.plita1();
	this.instance_2.setTransform(184.9,-33.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-41.1,-232.1,452.1,396.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 5
	this.instance = new lib.cookie_base0();
	this.instance.setTransform(307.5,-44.3,0.515,0.515);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.cookie_base0();
	this.instance_1.setTransform(11.5,-44.3,0.515,0.515);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 8
	this.instance_2 = new lib.cookie_base0();
	this.instance_2.setTransform(159.5,-44.3,0.515,0.515);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 9
	this.instance_3 = new lib.protiven();
	this.instance_3.setTransform(157.5,-37.5,1.383,1.383);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-119.1,-204.9,553.3,334.7);
p.frameBounds = [rect];


(lib.anim_pryanik30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_44 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(44).call(this.frame_44).wait(1));

	// Слой 7
	this.instance = new lib.forma();
	this.instance.setTransform(213.8,-113);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:213.2,y:-349,alpha:0.012},19).to({_off:true},1).wait(25));

	// Слой 6
	this.instance_1 = new lib.forma();
	this.instance_1.setTransform(129.8,47,1.029,1.029);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:129.2,y:-189,alpha:0.012},19).to({_off:true},1).wait(25));

	// Слой 2
	this.instance_2 = new lib.forma();
	this.instance_2.setTransform(40.5,-110.9,1.02,1.02);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:39.8,y:-346.9,alpha:0.012},19).to({_off:true},1).wait(25));

	// Слой 5
	this.instance_3 = new lib.cookie_base0();
	this.instance_3.setTransform(214.5,-106.5,0.539,0.539);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(28).to({scaleX:0.52,scaleY:0.52,x:307.5,y:-44.3},16).wait(1));

	// Слой 4
	this.instance_4 = new lib.cookie_base0();
	this.instance_4.setTransform(44.5,-105.5,0.539,0.539);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(28).to({scaleX:0.52,scaleY:0.52,x:11.5,y:-44.3},16).wait(1));

	// Слой 8
	this.instance_5 = new lib.cookie_base0();
	this.instance_5.setTransform(130.5,52.5,0.539,0.539);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(28).to({scaleX:0.52,scaleY:0.52,x:159.5,y:-44.3},16).wait(1));

	// Слой 9
	this.instance_6 = new lib.protiven();
	this.instance_6.setTransform(151.5,271.4);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(28).to({_off:false},0).to({scaleX:1.38,scaleY:1.38,x:157.5,y:-37.5,alpha:1},16).wait(1));

	// Слой 16
	this.instance_7 = new lib.flour();
	this.instance_7.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({y:421.3,alpha:0.012},17).to({_off:true},1).wait(27));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-202.5,484.9,526.8);
p.frameBounds = [rect, new cjs.Rectangle(-202.6,-214.9,484.8,549.1), new cjs.Rectangle(-202.6,-227.3,484.8,571.4), new cjs.Rectangle(-202.6,-239.7,484.8,593.7), new cjs.Rectangle(-202.6,-252.2,484.7,616), new cjs.Rectangle(-202.6,-264.6,484.7,638.3), new cjs.Rectangle(-202.6,-277,484.7,660.6), new cjs.Rectangle(-202.6,-289.4,484.6,682.8), new cjs.Rectangle(-202.6,-301.8,484.6,705.1), new cjs.Rectangle(-202.6,-314.3,484.6,727.5), new cjs.Rectangle(-202.6,-326.7,484.5,749.7), new cjs.Rectangle(-202.6,-339.1,484.5,772.1), new cjs.Rectangle(-202.6,-351.5,484.5,794.3), new cjs.Rectangle(-202.6,-363.9,484.4,816.6), new cjs.Rectangle(-202.6,-376.4,484.4,838.9), new cjs.Rectangle(-202.6,-388.8,484.4,861.2), new cjs.Rectangle(-202.6,-401.2,484.3,883.5), new cjs.Rectangle(-202.6,-413.6,484.3,905.8), new cjs.Rectangle(-29.9,-426.1,311.6,561.1), new cjs.Rectangle(-30,-438.5,311.7,573.5), rect=new cjs.Rectangle(-22.7,-189,304.3,324.1), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-48.5,-189.1,400,581.5), new cjs.Rectangle(-52.8,-185,409.6,561), new cjs.Rectangle(-57.3,-180.8,419.2,540.5), new cjs.Rectangle(-61.7,-176.7,428.8,519.9), new cjs.Rectangle(-66.1,-172.6,438.3,499.4), new cjs.Rectangle(-70.5,-168.5,447.9,478.9), new cjs.Rectangle(-74.9,-164.3,457.5,458.3), new cjs.Rectangle(-79.3,-160.2,467.1,437.8), new cjs.Rectangle(-83.8,-156,476.7,417.2), new cjs.Rectangle(-88.2,-152,486.2,396.7), new cjs.Rectangle(-92.6,-147.8,495.8,376.2), new cjs.Rectangle(-97,-143.7,505.4,355.7), new cjs.Rectangle(-101.4,-139.6,515,335.1), new cjs.Rectangle(-105.8,-138.2,524.6,317.4), new cjs.Rectangle(-110.3,-160.5,534.2,323.2), new cjs.Rectangle(-114.7,-182.6,543.7,329), new cjs.Rectangle(-119.1,-204.9,553.3,334.7)];


(lib.anim_pryanik29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.forma();
	this.instance.setTransform(213.8,-113);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.forma();
	this.instance_1.setTransform(129.8,47,1.029,1.029);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.forma();
	this.instance_2.setTransform(40.5,-110.9,1.02,1.02);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.cookie_base0();
	this.instance_3.setTransform(130.5,52.5,0.539,0.539);

	this.instance_4 = new lib.cookie_base0();
	this.instance_4.setTransform(214.5,-106.5,0.539,0.539);

	this.instance_5 = new lib.cookie_base0();
	this.instance_5.setTransform(44.5,-105.5,0.539,0.539);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 16
	this.instance_6 = new lib.flour();
	this.instance_6.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-202.5,484.9,526.8);
p.frameBounds = [rect];


(lib.anim_pryanik28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 7
	this.instance = new lib.forma();
	this.instance.setTransform(213.8,-113);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(15));

	// Слой 6
	this.instance_1 = new lib.forma();
	this.instance_1.setTransform(129.8,47,1.029,1.029);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Слой 2
	this.instance_2 = new lib.forma();
	this.instance_2.setTransform(40.5,-110.9,1.02,1.02);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

	// Слой 4
	this.instance_3 = new lib.testo2();
	this.instance_3.setTransform(134.5,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:500.5,y:62.4,alpha:0.012},13).to({_off:true},1).wait(1));

	// Слой 8
	this.instance_4 = new lib.cookie_base0();
	this.instance_4.setTransform(130.5,52.5,0.539,0.539);

	this.instance_5 = new lib.cookie_base0();
	this.instance_5.setTransform(214.5,-106.5,0.539,0.539);

	this.instance_6 = new lib.cookie_base0();
	this.instance_6.setTransform(44.5,-105.5,0.539,0.539);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(15));

	// Слой 16
	this.instance_7 = new lib.flour();
	this.instance_7.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.5,537.1,556.8);
p.frameBounds = [rect, new cjs.Rectangle(-202.6,-224.9,565.3,549.2), new cjs.Rectangle(-202.6,-217.3,593.4,541.6), new cjs.Rectangle(-202.6,-209.8,621.6,534.1), new cjs.Rectangle(-202.6,-202.5,649.7,526.8), new cjs.Rectangle(-202.6,-202.5,677.9,526.8), new cjs.Rectangle(-202.6,-202.5,706,526.8), new cjs.Rectangle(-202.6,-202.5,734.2,526.8), new cjs.Rectangle(-202.6,-202.5,762.4,526.8), new cjs.Rectangle(-202.6,-202.5,790.5,526.8), new cjs.Rectangle(-202.6,-202.5,818.7,526.8), new cjs.Rectangle(-202.6,-202.5,846.8,526.8), new cjs.Rectangle(-202.6,-202.5,875,526.8), new cjs.Rectangle(-202.6,-202.5,903.1,526.8), new cjs.Rectangle(-202.6,-202.5,484.9,526.8)];


(lib.anim_pryanik27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.forma();
	this.instance.setTransform(213.8,-113);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.forma();
	this.instance_1.setTransform(129.8,47,1.029,1.029);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.forma();
	this.instance_2.setTransform(40.5,-110.9,1.02,1.02);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 4
	this.instance_3 = new lib.testo2();
	this.instance_3.setTransform(134.5,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.cookie_base0();
	this.instance_4.setTransform(130.5,52.5,0.539,0.539);

	this.instance_5 = new lib.cookie_base0();
	this.instance_5.setTransform(214.5,-106.5,0.539,0.539);

	this.instance_6 = new lib.cookie_base0();
	this.instance_6.setTransform(44.5,-105.5,0.539,0.539);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// Слой 16
	this.instance_7 = new lib.flour();
	this.instance_7.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.5,537.1,556.8);
p.frameBounds = [rect];


(lib.anim_pryanik26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// Слой 7
	this.instance = new lib.forma();
	this.instance.setTransform(496.8,4,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.12,scaleY:1.12,x:209.8,y:-116},9).to({scaleX:1,scaleY:1,x:213.8,y:-113},10).wait(1));

	// Слой 6
	this.instance_1 = new lib.forma();
	this.instance_1.setTransform(129.8,47,1.029,1.029);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(20));

	// Слой 2
	this.instance_2 = new lib.forma();
	this.instance_2.setTransform(40.5,-110.9,1.02,1.02);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(20));

	// Слой 4
	this.instance_3 = new lib.testo();
	this.instance_3.setTransform(134.5,-36);

	this.instance_4 = new lib.testo2();
	this.instance_4.setTransform(134.5,-36);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3}]}).to({state:[{t:this.instance_4}]},19).wait(1));

	// Слой 8
	this.instance_5 = new lib.cookie_base0();
	this.instance_5.setTransform(130.5,52.5,0.539,0.539);

	this.instance_6 = new lib.cookie_base0();
	this.instance_6.setTransform(214.5,-106.5,0.539,0.539);

	this.instance_7 = new lib.cookie_base0();
	this.instance_7.setTransform(44.5,-105.5,0.539,0.539);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]},19).wait(1));

	// Слой 16
	this.instance_8 = new lib.flour();
	this.instance_8.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(20));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.5,747.9,556.8);
p.frameBounds = [rect, new cjs.Rectangle(-202.6,-232.5,719.1,556.8), new cjs.Rectangle(-202.6,-232.5,690.3,556.8), new cjs.Rectangle(-202.6,-232.5,661.6,556.8), new cjs.Rectangle(-202.6,-232.5,632.8,556.8), new cjs.Rectangle(-202.6,-232.5,604,556.8), new cjs.Rectangle(-202.6,-232.5,575.2,556.8), new cjs.Rectangle(-202.6,-232.5,546.5,556.8), rect=new cjs.Rectangle(-202.6,-232.5,537.1,556.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 6
	this.instance = new lib.forma();
	this.instance.setTransform(129.8,47,1.029,1.029);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.forma();
	this.instance_1.setTransform(40.5,-110.9,1.02,1.02);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 4
	this.instance_2 = new lib.testo();
	this.instance_2.setTransform(134.5,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 16
	this.instance_3 = new lib.flour();
	this.instance_3.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 18
	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(496.8,4,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.5,747.9,556.8);
p.frameBounds = [rect];


(lib.anim_pryanik24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// Слой 6
	this.instance = new lib.forma();
	this.instance.setTransform(400.8,52,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.15,scaleY:1.15,x:126.8,y:54},9).to({scaleX:1.03,scaleY:1.03,x:129.8,y:47},10).wait(1));

	// Слой 2
	this.instance_1 = new lib.forma();
	this.instance_1.setTransform(40.5,-110.9,1.02,1.02);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(20));

	// Слой 4
	this.instance_2 = new lib.testo();
	this.instance_2.setTransform(134.5,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(20));

	// Слой 16
	this.instance_3 = new lib.flour();
	this.instance_3.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(20));

	// Слой 18
	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(496.8,4,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(20));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.5,747.9,556.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.forma();
	this.instance.setTransform(40.5,-110.9,1.02,1.02);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.testo();
	this.instance_1.setTransform(134.5,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 16
	this.instance_2 = new lib.flour();
	this.instance_2.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 18
	this.instance_3 = new lib.forma();
	this.instance_3.setTransform(400.8,52,0.708,0.708);

	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(496.8,4,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.5,747.9,556.8);
p.frameBounds = [rect];


(lib.anim_pryanik22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_20 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(20).call(this.frame_20).wait(1));

	// Слой 2
	this.instance = new lib.forma();
	this.instance.setTransform(423.5,-99.9,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.11,scaleY:1.11,x:42.5,y:-113.9},10).to({scaleX:1.02,scaleY:1.02,x:40.5,y:-110.9},10).wait(1));

	// Слой 4
	this.instance_1 = new lib.testo();
	this.instance_1.setTransform(134.5,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(21));

	// Слой 16
	this.instance_2 = new lib.flour();
	this.instance_2.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(21));

	// Слой 18
	this.instance_3 = new lib.forma();
	this.instance_3.setTransform(400.8,52,0.708,0.708);

	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(496.8,4,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.5,747.9,556.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.cook1();
	this.instance.setTransform(136.1,-38.5,1.013,1.013,52.2);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.testo();
	this.instance_1.setTransform(134.5,-36);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 16
	this.instance_2 = new lib.flour();
	this.instance_2.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 18
	this.instance_3 = new lib.forma();
	this.instance_3.setTransform(400.8,52,0.708,0.708);

	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(496.8,4,0.708,0.708);

	this.instance_5 = new lib.forma();
	this.instance_5.setTransform(423.5,-99.9,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.5,747.9,556.8);
p.frameBounds = [rect];


(lib.anim_pryanik20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_89 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(89).call(this.frame_89).wait(1));

	// Слой 2
	this.instance = new lib.skalka();
	this.instance.setTransform(136,-95.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:45.1},14).to({y:-191.9},15).to({y:111.1},15).to({y:-174.9},15).to({y:117.1},15).to({rotation:-60,x:-164.9,y:-57.9,alpha:0.012},14).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.cook1();
	this.instance_1.setTransform(136.1,-38.5,0.787,0.787,52.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.01,scaleY:1.01,alpha:0.012},44).wait(46));

	// Слой 4
	this.instance_2 = new lib.testo();
	this.instance_2.setTransform(134.5,-36);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({alpha:1},44).wait(46));

	// Слой 16
	this.instance_3 = new lib.flour();
	this.instance_3.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(90));

	// Слой 18
	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(400.8,52,0.708,0.708);

	this.instance_5 = new lib.forma();
	this.instance_5.setTransform(496.8,4,0.708,0.708);

	this.instance_6 = new lib.forma();
	this.instance_6.setTransform(423.5,-99.9,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.5,747.9,556.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-215.6,-232.5,760.9,556.8), new cjs.Rectangle(-229.3,-232.5,774.7,556.8), new cjs.Rectangle(-242.3,-232.5,787.7,556.8), new cjs.Rectangle(-254.6,-232.5,799.9,556.8), new cjs.Rectangle(-266.5,-232.5,811.8,556.8), new cjs.Rectangle(-202.6,-232.5,747.9,556.8)];


(lib.anim_pryanik19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 2
	this.instance = new lib.skalka();
	this.instance.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:0,x:136,y:-95.9},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.cook1();
	this.instance_1.setTransform(136.1,-38.5,0.787,0.787,52.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 16
	this.instance_2 = new lib.flour();
	this.instance_2.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 18
	this.instance_3 = new lib.forma();
	this.instance_3.setTransform(400.8,52,0.708,0.708);

	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(496.8,4,0.708,0.708);

	this.instance_5 = new lib.forma();
	this.instance_5.setTransform(423.5,-99.9,0.708,0.708);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-187.8,747.9,512.1);
p.frameBounds = [rect, rect=new cjs.Rectangle(-202.6,-187.5,747.9,511.8), rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.cook1();
	this.instance.setTransform(136.1,-38.5,0.787,0.787,52.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 16
	this.instance_1 = new lib.flour();
	this.instance_1.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 18
	this.instance_2 = new lib.forma();
	this.instance_2.setTransform(400.8,52,0.708,0.708);

	this.instance_3 = new lib.forma();
	this.instance_3.setTransform(496.8,4,0.708,0.708);

	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_5 = new lib.skalka();
	this.instance_5.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-187.8,747.9,512.1);
p.frameBounds = [rect];


(lib.anim_pryanik17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(19).call(this.frame_19).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(184.5,-36.5,0.66,0.66,112.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:127.2,x:-142.2,y:-252.7},6).to({x:-31.2,y:-159.7},8).to({rotation:82.2,x:-119.1,y:-209.7,alpha:0.012},4).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_1 = new lib.cook1();
	this.instance_1.setTransform(169.5,-43.6,1,1,37.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:52.2,x:25.1,y:-131.5},6).to({scaleX:0.79,scaleY:0.79,x:136.1,y:-38.5},8).wait(6));

	// Слой 17
	this.instance_2 = new lib.plate();
	this.instance_2.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:15,x:28.4,y:-118.6},6).to({x:-127.6,y:-225.6,alpha:0.012},8).to({_off:true},1).wait(5));

	// Слой 16
	this.instance_3 = new lib.flour();
	this.instance_3.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(20));

	// Слой 18
	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(400.8,52,0.708,0.708);

	this.instance_5 = new lib.forma();
	this.instance_5.setTransform(496.8,4,0.708,0.708);

	this.instance_6 = new lib.forma();
	this.instance_6.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_7 = new lib.skalka();
	this.instance_7.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(20));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.8,747.9,557.1);
p.frameBounds = [rect, new cjs.Rectangle(-202.6,-248.1,747.9,572.4), new cjs.Rectangle(-202.6,-263.2,747.9,587.5), new cjs.Rectangle(-202.6,-279.2,747.9,603.5), new cjs.Rectangle(-202.6,-300.3,747.9,624.6), new cjs.Rectangle(-202.6,-320.9,747.9,645.2), new cjs.Rectangle(-248.1,-342.1,793.4,666.4), new cjs.Rectangle(-234,-354.6,779.3,678.9), new cjs.Rectangle(-233,-368,778.3,692.3), new cjs.Rectangle(-252.5,-381.4,797.8,705.7), new cjs.Rectangle(-271.9,-394.8,817.3,719.1), new cjs.Rectangle(-291.4,-408.1,836.8,732.4), new cjs.Rectangle(-310.9,-421.5,856.3,745.8), new cjs.Rectangle(-330.4,-434.9,875.8,759.2), new cjs.Rectangle(-350.5,-448.9,895.9,773.2), new cjs.Rectangle(-202.6,-245,747.9,569.3), new cjs.Rectangle(-202.6,-238.6,747.9,562.9), new cjs.Rectangle(-211.4,-230,756.7,554.3), new cjs.Rectangle(-234.6,-251.1,779.9,575.4), new cjs.Rectangle(-202.6,-187.8,747.9,512.1)];


(lib.anim_pryanik16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(184.5,-36.5,0.66,0.66,112.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.cook1();
	this.instance_1.setTransform(169.5,-43.6,1,1,37.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 16
	this.instance_2 = new lib.flour();
	this.instance_2.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 17
	this.instance_3 = new lib.plate();
	this.instance_3.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 18
	this.instance_4 = new lib.forma();
	this.instance_4.setTransform(400.8,52,0.708,0.708);

	this.instance_5 = new lib.forma();
	this.instance_5.setTransform(496.8,4,0.708,0.708);

	this.instance_6 = new lib.forma();
	this.instance_6.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_7 = new lib.skalka();
	this.instance_7.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-232.8,747.9,557.1);
p.frameBounds = [rect];


(lib.anim_pryanik15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_119 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(119).call(this.frame_119).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(67.5,-124.5,0.66,0.66,112.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-17.5,y:-56.5},16).to({x:75.5,y:33.5},15).to({x:163.5,y:-46.5},15).to({x:159.5,y:-150.5},21).to({x:0.5,y:-135.5},18).to({x:12.5,y:-5.5},17).to({x:184.5,y:-36.5},16).wait(2));

	// Слой 7
	this.instance_1 = new lib.cook1();
	this.instance_1.setTransform(169.5,-43.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:-48.7,alpha:0.16},17).to({rotation:-89.9,alpha:0.371},14).to({rotation:-144.1,alpha:0.602},20).to({rotation:-174.1,alpha:0.789},17).to({rotation:-224.4,alpha:1},17).to({rotation:-269.4},18).to({rotation:-322.8},16).wait(1));

	// Слой 15
	this.instance_2 = new lib.ingr();
	this.instance_2.setTransform(176.5,-57);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(68).to({alpha:0.012},50).to({_off:true},1).wait(1));

	// Слой 16
	this.instance_3 = new lib.flour();
	this.instance_3.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(120));

	// Слой 17
	this.instance_4 = new lib.plate();
	this.instance_4.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(120));

	// Слой 18
	this.instance_5 = new lib.forma();
	this.instance_5.setTransform(400.8,52,0.708,0.708);

	this.instance_6 = new lib.forma();
	this.instance_6.setTransform(496.8,4,0.708,0.708);

	this.instance_7 = new lib.forma();
	this.instance_7.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_8 = new lib.skalka();
	this.instance_8.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(120));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,538.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-216.5,747.9,540.8), new cjs.Rectangle(-202.6,-220.2,747.9,544.5), new cjs.Rectangle(-202.6,-223.7,747.9,548), new cjs.Rectangle(-202.6,-226.5,747.9,550.8), new cjs.Rectangle(-202.6,-229.1,747.9,553.4), new cjs.Rectangle(-202.6,-231,747.9,555.3), new cjs.Rectangle(-202.6,-232.5,747.9,556.8), new cjs.Rectangle(-202.6,-233.6,747.9,557.9), new cjs.Rectangle(-202.6,-234.1,747.9,558.4), new cjs.Rectangle(-202.6,-234.2,747.9,558.5), new cjs.Rectangle(-202.6,-234.1,747.9,558.4), new cjs.Rectangle(-202.6,-232.9,747.9,557.2), new cjs.Rectangle(-202.6,-231.5,747.9,555.8), new cjs.Rectangle(-202.6,-229.6,747.9,553.9), new cjs.Rectangle(-202.6,-227.4,747.9,551.7), new cjs.Rectangle(-202.6,-224.5,747.9,548.8), new cjs.Rectangle(-202.6,-221.1,747.9,545.4), new cjs.Rectangle(-202.6,-217.3,747.9,541.6), rect=new cjs.Rectangle(-202.6,-214.4,747.9,538.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-214.8,747.9,539.1), new cjs.Rectangle(-202.6,-218.7,747.9,543), new cjs.Rectangle(-202.6,-222.1,747.9,546.4), new cjs.Rectangle(-202.6,-225.1,747.9,549.4), new cjs.Rectangle(-202.6,-227.5,747.9,551.8), new cjs.Rectangle(-202.6,-229.7,747.9,554), new cjs.Rectangle(-202.6,-231.5,747.9,555.8), new cjs.Rectangle(-202.6,-232.8,747.9,557.1), new cjs.Rectangle(-202.6,-233.8,747.9,558.1), rect=new cjs.Rectangle(-202.6,-234.3,747.9,558.6), rect, new cjs.Rectangle(-202.6,-233.9,747.9,558.2), new cjs.Rectangle(-202.6,-233.1,747.9,557.4), new cjs.Rectangle(-202.6,-232.1,747.9,556.4), new cjs.Rectangle(-202.6,-230.8,747.9,555.1), new cjs.Rectangle(-202.6,-229.7,747.9,554), new cjs.Rectangle(-202.6,-228.2,747.9,552.5), new cjs.Rectangle(-202.6,-226.8,747.9,551.1), new cjs.Rectangle(-202.6,-225.1,747.9,549.4), new cjs.Rectangle(-202.6,-223.2,747.9,547.5), new cjs.Rectangle(-202.6,-221.1,747.9,545.4), new cjs.Rectangle(-202.6,-218.9,747.9,543.2), new cjs.Rectangle(-202.6,-216.6,747.9,540.9), rect=new cjs.Rectangle(-202.6,-214.4,747.9,538.7), rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-217.7,747.9,542), new cjs.Rectangle(-202.6,-216.5,747.9,540.8), new cjs.Rectangle(-202.6,-215.7,747.9,540), new cjs.Rectangle(-202.6,-214.8,747.9,539.1), rect=new cjs.Rectangle(-202.6,-214.4,747.9,538.7), rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-217.3,747.9,541.6), new cjs.Rectangle(-202.6,-221.2,747.9,545.5), new cjs.Rectangle(-202.6,-224.6,747.9,548.9), new cjs.Rectangle(-202.6,-227.5,747.9,551.8), new cjs.Rectangle(-202.6,-229.8,747.9,554.1), new cjs.Rectangle(-202.6,-231.6,747.9,555.9), new cjs.Rectangle(-202.6,-233,747.9,557.3), new cjs.Rectangle(-202.6,-233.9,747.9,558.2), new cjs.Rectangle(-202.6,-234.5,747.9,558.8), new cjs.Rectangle(-202.6,-234.1,747.9,558.4), new cjs.Rectangle(-202.6,-233.6,747.9,557.9), new cjs.Rectangle(-202.6,-232.8,747.9,557.1), new cjs.Rectangle(-202.6,-231.6,747.9,555.9), new cjs.Rectangle(-202.6,-230.2,747.9,554.5), new cjs.Rectangle(-202.6,-228.3,747.9,552.6), new cjs.Rectangle(-202.6,-226,747.9,550.3), new cjs.Rectangle(-202.6,-223.4,747.9,547.7), new cjs.Rectangle(-202.6,-220.5,747.9,544.8), new cjs.Rectangle(-202.6,-217.3,747.9,541.6), rect=new cjs.Rectangle(-202.6,-214.4,747.9,538.7), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-215.5,747.9,539.8), new cjs.Rectangle(-202.6,-219.9,747.9,544.2), new cjs.Rectangle(-202.6,-224,747.9,548.3), new cjs.Rectangle(-202.6,-227.2,747.9,551.5), new cjs.Rectangle(-202.6,-230,747.9,554.3), new cjs.Rectangle(-202.6,-232,747.9,556.3), new cjs.Rectangle(-202.6,-233.3,747.9,557.6), new cjs.Rectangle(-202.6,-234.1,747.9,558.4), new cjs.Rectangle(-202.6,-234.2,747.9,558.5), new cjs.Rectangle(-202.6,-233.7,747.9,558), new cjs.Rectangle(-202.6,-232.8,747.9,557.1)];


(lib.anim_pryanik14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_71 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(155.4,-42.9,0.611,0.611,97.2);

	this.instance_1 = new lib.spoon4();
	this.instance_1.setTransform(246.3,-27.9,0.611,0.611,112.2);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:112.2,x:246.3,y:-27.9},8).to({_off:true},1).wait(12).to({_off:false,scaleX:0.66,scaleY:0.66,x:78.5,y:-90.5},3).to({scaleX:0.61,scaleY:0.61,rotation:97.2,x:155.4,y:-42.9},11).to({rotation:112.2,x:246.3,y:-27.9},8).to({_off:true},1).wait(12).to({_off:false,scaleX:0.66,scaleY:0.66,x:67.5,y:-124.5},3).wait(13));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(8).to({_off:false},1).to({scaleX:0.66,scaleY:0.66,rotation:97.2,x:78.5,y:-90.5},12).to({_off:true,rotation:112.2},3).wait(19).to({_off:false,scaleX:0.61,scaleY:0.61,x:246.3,y:-27.9},1).to({scaleX:0.66,scaleY:0.66,rotation:97.2,x:61.5,y:-117.5},12).to({_off:true,rotation:112.2,x:67.5,y:-124.5},3).wait(13));

	// Слой 5
	this.instance_2 = new lib.shugar2();
	this.instance_2.setTransform(179.4,-14.7,0.65,0.79);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(24).to({_off:false},0).wait(48));

	// Слой 6
	this.instance_3 = new lib.shugar2();
	this.instance_3.setTransform(171.6,-46.3,0.65,0.79);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(59).to({_off:false},0).wait(13));

	// Слой 2
	this.instance_4 = new lib.shugar1();
	this.instance_4.setTransform(325,28.7,1.254,1.254);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(59).to({x:498,y:90.7,alpha:0.012},11).to({_off:true},1).wait(1));

	// Слой 15
	this.instance_5 = new lib.butter2();
	this.instance_5.setTransform(150.5,-46.6,0.736,0.736);

	this.instance_6 = new lib.butter2();
	this.instance_6.setTransform(124.5,-62.3,0.736,0.736);

	this.instance_7 = new lib.broken_egg2();
	this.instance_7.setTransform(173.5,-55.5);

	this.instance_8 = new lib.flour1();
	this.instance_8.setTransform(170.5,-28.5);

	this.instance_9 = new lib.flour1();
	this.instance_9.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(72));

	// Слой 16
	this.instance_10 = new lib.flour();
	this.instance_10.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(72));

	// Слой 17
	this.instance_11 = new lib.plate();
	this.instance_11.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(72));

	// Слой 18
	this.instance_12 = new lib.forma();
	this.instance_12.setTransform(400.8,52,0.708,0.708);

	this.instance_13 = new lib.forma();
	this.instance_13.setTransform(496.8,4,0.708,0.708);

	this.instance_14 = new lib.forma();
	this.instance_14.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_15 = new lib.skalka();
	this.instance_15.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(72));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,538.7);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-214.4,763,538.7), new cjs.Rectangle(-202.6,-214.4,778.7,538.7), new cjs.Rectangle(-202.6,-214.4,794.5,538.7), new cjs.Rectangle(-202.6,-214.4,747.9,538.7)];


(lib.anim_pryanik13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(155.4,-42.9,0.611,0.611,97.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.shugar1();
	this.instance_1.setTransform(325,28.7,1.254,1.254);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 15
	this.instance_2 = new lib.butter2();
	this.instance_2.setTransform(150.5,-46.6,0.736,0.736);

	this.instance_3 = new lib.butter2();
	this.instance_3.setTransform(124.5,-62.3,0.736,0.736);

	this.instance_4 = new lib.broken_egg2();
	this.instance_4.setTransform(173.5,-55.5);

	this.instance_5 = new lib.flour1();
	this.instance_5.setTransform(170.5,-28.5);

	this.instance_6 = new lib.flour1();
	this.instance_6.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 16
	this.instance_7 = new lib.flour();
	this.instance_7.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// Слой 17
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 18
	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(400.8,52,0.708,0.708);

	this.instance_10 = new lib.forma();
	this.instance_10.setTransform(496.8,4,0.708,0.708);

	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_12 = new lib.skalka();
	this.instance_12.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,538.7);
p.frameBounds = [rect];


(lib.anim_pryanik12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.spoon();
	this.instance.setTransform(125.4,256,0.511,0.511,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.61,scaleY:0.61,rotation:97.2,x:155.4,y:-42.9},9).wait(1));

	// Слой 2
	this.instance_1 = new lib.shugar1();
	this.instance_1.setTransform(439,256.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.25,scaleY:1.25,x:325,y:28.7},9).wait(1));

	// Слой 15
	this.instance_2 = new lib.butter2();
	this.instance_2.setTransform(150.5,-46.6,0.736,0.736);

	this.instance_3 = new lib.butter2();
	this.instance_3.setTransform(124.5,-62.3,0.736,0.736);

	this.instance_4 = new lib.broken_egg2();
	this.instance_4.setTransform(173.5,-55.5);

	this.instance_5 = new lib.flour1();
	this.instance_5.setTransform(170.5,-28.5);

	this.instance_6 = new lib.flour1();
	this.instance_6.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 16
	this.instance_7 = new lib.flour();
	this.instance_7.setTransform(-138.8,253.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 17
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 18
	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(400.8,52,0.708,0.708);

	this.instance_10 = new lib.forma();
	this.instance_10.setTransform(496.8,4,0.708,0.708);

	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_12 = new lib.skalka();
	this.instance_12.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,556.3);
p.frameBounds = [rect, rect=new cjs.Rectangle(-202.6,-214.4,747.9,538.7), rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 15
	this.instance = new lib.butter2();
	this.instance.setTransform(150.5,-46.6,0.736,0.736);

	this.instance_1 = new lib.butter2();
	this.instance_1.setTransform(124.5,-62.3,0.736,0.736);

	this.instance_2 = new lib.broken_egg2();
	this.instance_2.setTransform(173.5,-55.5);

	this.instance_3 = new lib.flour1();
	this.instance_3.setTransform(170.5,-28.5);

	this.instance_4 = new lib.flour1();
	this.instance_4.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 16
	this.instance_5 = new lib.shugar1();
	this.instance_5.setTransform(439,256.2);

	this.instance_6 = new lib.flour();
	this.instance_6.setTransform(-138.8,253.4);

	this.instance_7 = new lib.spoon_inv();
	this.instance_7.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// Слой 17
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 18
	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(400.8,52,0.708,0.708);

	this.instance_10 = new lib.forma();
	this.instance_10.setTransform(496.8,4,0.708,0.708);

	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_12 = new lib.skalka();
	this.instance_12.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,563.8);
p.frameBounds = [rect];


(lib.anim_pryanik10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_71 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(1));

	// Слой 9
	this.instance = new lib.butter2();
	this.instance.setTransform(266.5,-143.5,0.362,0.362,-30);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(32).to({_off:false},0).to({scaleX:0.55,scaleY:0.55,x:300.5,y:-139.5,alpha:1},5).to({x:183.5,y:-85.5},11).to({scaleX:0.74,scaleY:0.74,rotation:0,x:150.5,y:-46.6},7).wait(17));

	// Слой 8
	this.instance_1 = new lib.butter2();
	this.instance_1.setTransform(266.5,-143.5,0.362,0.362,-30);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.55,scaleY:0.55,x:300.5,y:-139.5,alpha:1},5).to({x:183.5,y:-85.5},11).to({scaleX:0.74,scaleY:0.74,rotation:0,x:124.5,y:-62.3},7).wait(49));

	// Слой 7
	this.instance_2 = new lib.butter3();
	this.instance_2.setTransform(344.8,-182.4,1,1,-22.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:370.8,y:-170.4},5).to({x:253.8,y:-116.4},11).wait(7).to({x:344.8,y:-182.4},9).to({x:370.8,y:-170.4},5).to({x:253.8,y:-116.4},11).wait(7).to({rotation:-7.7,x:337.8,y:-163.4},7).to({rotation:-7.7,x:484.8,y:-226.4,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_3 = new lib.butter1();
	this.instance_3.setTransform(282.5,-140.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(62).to({x:429.5,y:-203.5,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_4 = new lib.broken_egg2();
	this.instance_4.setTransform(173.5,-55.5);

	this.instance_5 = new lib.flour1();
	this.instance_5.setTransform(170.5,-28.5);

	this.instance_6 = new lib.flour1();
	this.instance_6.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(72));

	// Слой 2
	this.instance_7 = new lib.shugar1();
	this.instance_7.setTransform(439,256.2);

	this.instance_8 = new lib.flour();
	this.instance_8.setTransform(-138.8,253.4);

	this.instance_9 = new lib.spoon_inv();
	this.instance_9.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(72));

	// Слой 1
	this.instance_10 = new lib.plate();
	this.instance_10.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(72));

	// Слой 4
	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(400.8,52,0.708,0.708);

	this.instance_12 = new lib.forma();
	this.instance_12.setTransform(496.8,4,0.708,0.708);

	this.instance_13 = new lib.forma();
	this.instance_13.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_14 = new lib.skalka();
	this.instance_14.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(72));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-248.5,747.9,598);
p.frameBounds = [rect, new cjs.Rectangle(-202.6,-245.8,747.9,595.3), new cjs.Rectangle(-202.6,-243.4,747.9,592.8), new cjs.Rectangle(-202.6,-241,747.9,590.5), new cjs.Rectangle(-202.6,-238.6,747.9,588.1), new cjs.Rectangle(-202.6,-236.5,747.9,586), new cjs.Rectangle(-202.6,-231.4,747.9,580.8), new cjs.Rectangle(-202.6,-226.5,747.9,575.9), new cjs.Rectangle(-202.6,-221.5,747.9,571), new cjs.Rectangle(-202.6,-216.6,747.9,566.1), rect=new cjs.Rectangle(-202.6,-214.4,747.9,563.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-218.9,747.9,568.3), new cjs.Rectangle(-202.6,-226.2,747.9,575.7), new cjs.Rectangle(-202.6,-233.6,747.9,583), new cjs.Rectangle(-202.6,-240.9,747.9,590.3), new cjs.Rectangle(-202.6,-248.5,747.9,598), new cjs.Rectangle(-202.6,-245.8,747.9,595.3), new cjs.Rectangle(-202.6,-243.4,747.9,592.8), new cjs.Rectangle(-202.6,-241,747.9,590.5), new cjs.Rectangle(-202.6,-238.6,747.9,588.1), new cjs.Rectangle(-202.6,-236.5,747.9,586), new cjs.Rectangle(-202.6,-231.4,747.9,580.8), new cjs.Rectangle(-202.6,-226.5,747.9,575.9), new cjs.Rectangle(-202.6,-221.5,747.9,571), new cjs.Rectangle(-202.6,-216.6,747.9,566.1), rect=new cjs.Rectangle(-202.6,-214.4,747.9,563.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-218.2,747.9,567.7), new cjs.Rectangle(-202.6,-226.1,747.9,575.5), new cjs.Rectangle(-202.6,-234,747.9,583.4), new cjs.Rectangle(-202.6,-241.8,747.9,591.3), new cjs.Rectangle(-202.6,-249.7,765.4,599.2), new cjs.Rectangle(-202.6,-257.6,783.8,607), new cjs.Rectangle(-202.6,-265.9,802.2,615.3), new cjs.Rectangle(-202.6,-214.4,747.9,563.8)];


(lib.anim_pryanik9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.butter3();
	this.instance.setTransform(344.8,-182.4,1,1,-22.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 5
	this.instance_1 = new lib.butter1();
	this.instance_1.setTransform(282.5,-140.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.broken_egg2();
	this.instance_2.setTransform(173.5,-55.5);

	this.instance_3 = new lib.flour1();
	this.instance_3.setTransform(170.5,-28.5);

	this.instance_4 = new lib.flour1();
	this.instance_4.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 2
	this.instance_5 = new lib.shugar1();
	this.instance_5.setTransform(439,256.2);

	this.instance_6 = new lib.flour();
	this.instance_6.setTransform(-138.8,253.4);

	this.instance_7 = new lib.spoon_inv();
	this.instance_7.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(1));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 4
	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(400.8,52,0.708,0.708);

	this.instance_10 = new lib.forma();
	this.instance_10.setTransform(496.8,4,0.708,0.708);

	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_12 = new lib.skalka();
	this.instance_12.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-248.5,747.9,598);
p.frameBounds = [rect];


(lib.anim_pryanik8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 7
	this.instance = new lib.butter3();
	this.instance.setTransform(305.5,276.4,1,1,30);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-22.7,x:344.8,y:-182.4},9).wait(1));

	// Слой 5
	this.instance_1 = new lib.butter1();
	this.instance_1.setTransform(245.2,247.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:282.5,y:-140.5},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.broken_egg2();
	this.instance_2.setTransform(173.5,-55.5);

	this.instance_3 = new lib.flour1();
	this.instance_3.setTransform(170.5,-28.5);

	this.instance_4 = new lib.flour1();
	this.instance_4.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(10));

	// Слой 2
	this.instance_5 = new lib.shugar1();
	this.instance_5.setTransform(439,256.2);

	this.instance_6 = new lib.flour();
	this.instance_6.setTransform(-138.8,253.4);

	this.instance_7 = new lib.spoon_inv();
	this.instance_7.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(10));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 4
	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(400.8,52,0.708,0.708);

	this.instance_10 = new lib.forma();
	this.instance_10.setTransform(496.8,4,0.708,0.708);

	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_12 = new lib.skalka();
	this.instance_12.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,568.4);
p.frameBounds = [rect, rect=new cjs.Rectangle(-202.6,-214.4,747.9,563.8), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-248.5,747.9,598)];


(lib.anim_pryanik7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 6
	this.instance = new lib.broken_egg2();
	this.instance.setTransform(173.5,-55.5);

	this.instance_1 = new lib.flour1();
	this.instance_1.setTransform(170.5,-28.5);

	this.instance_2 = new lib.flour1();
	this.instance_2.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 2
	this.instance_3 = new lib.butter3();
	this.instance_3.setTransform(305.5,276.4,1,1,30);

	this.instance_4 = new lib.shugar1();
	this.instance_4.setTransform(439,256.2);

	this.instance_5 = new lib.butter1();
	this.instance_5.setTransform(245.2,247.3);

	this.instance_6 = new lib.flour();
	this.instance_6.setTransform(-138.8,253.4);

	this.instance_7 = new lib.spoon_inv();
	this.instance_7.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 4
	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(400.8,52,0.708,0.708);

	this.instance_10 = new lib.forma();
	this.instance_10.setTransform(496.8,4,0.708,0.708);

	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_12 = new lib.skalka();
	this.instance_12.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,568.4);
p.frameBounds = [rect];


(lib.anim_pryanik6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_31 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(31).call(this.frame_31).wait(1));

	// Слой 7
	this.instance = new lib.broken_egg2();
	this.instance.setTransform(167.7,-163.5,0.34,1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({_off:false},0).to({scaleX:1,x:173.5,y:-55.5},6).wait(12));

	// Слой 8
	this.instance_1 = new lib.broken_egg1();
	this.instance_1.setTransform(169.5,-196.5);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({_off:false},0).to({y:-184.5},6).to({rotation:30,x:268.5,y:-245.5,alpha:0.012},10).to({_off:true},1).wait(1));

	// Слой 5
	this.instance_2 = new lib.egg();
	this.instance_2.setTransform(175.5,-149.5,1,1,90);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({x:173.5,y:-218.5},6).to({y:-206.5},2).to({y:-218.5},3).to({y:-206.5},2).to({_off:true},1).wait(18));

	// Слой 6
	this.instance_3 = new lib.flour1();
	this.instance_3.setTransform(170.5,-28.5);

	this.instance_4 = new lib.flour1();
	this.instance_4.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(32));

	// Слой 2
	this.instance_5 = new lib.butter3();
	this.instance_5.setTransform(305.5,276.4,1,1,30);

	this.instance_6 = new lib.shugar1();
	this.instance_6.setTransform(439,256.2);

	this.instance_7 = new lib.butter1();
	this.instance_7.setTransform(245.2,247.3);

	this.instance_8 = new lib.flour();
	this.instance_8.setTransform(-138.8,253.4);

	this.instance_9 = new lib.spoon_inv();
	this.instance_9.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(32));

	// Слой 1
	this.instance_10 = new lib.plate();
	this.instance_10.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(32));

	// Слой 4
	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(400.8,52,0.708,0.708);

	this.instance_12 = new lib.forma();
	this.instance_12.setTransform(496.8,4,0.708,0.708);

	this.instance_13 = new lib.forma();
	this.instance_13.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_14 = new lib.skalka();
	this.instance_14.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(32));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,568.4);
p.frameBounds = [rect, rect, new cjs.Rectangle(-202.6,-222.5,747.9,576.5), new cjs.Rectangle(-202.6,-234,747.9,588), new cjs.Rectangle(-202.6,-245.5,747.9,599.5), new cjs.Rectangle(-202.6,-257,747.9,611), new cjs.Rectangle(-202.6,-268.5,747.9,622.5), new cjs.Rectangle(-202.6,-262.5,747.9,616.5), new cjs.Rectangle(-202.6,-256.5,747.9,610.5), new cjs.Rectangle(-202.6,-260.5,747.9,614.5), new cjs.Rectangle(-202.6,-264.5,747.9,618.5), new cjs.Rectangle(-202.6,-268.5,747.9,622.5), new cjs.Rectangle(-202.6,-262.5,747.9,616.5), new cjs.Rectangle(-202.6,-256.5,747.9,610.5), new cjs.Rectangle(-202.6,-252.5,747.9,606.5), new cjs.Rectangle(-202.6,-250.5,747.9,604.5), new cjs.Rectangle(-202.6,-248.5,747.9,602.5), new cjs.Rectangle(-202.6,-246.5,747.9,600.5), new cjs.Rectangle(-202.6,-244.5,747.9,598.5), new cjs.Rectangle(-202.6,-242.5,747.9,596.5), new cjs.Rectangle(-202.6,-240.5,747.9,594.5), new cjs.Rectangle(-202.6,-251.7,747.9,605.7), new cjs.Rectangle(-202.6,-262.5,747.9,616.5), new cjs.Rectangle(-202.6,-273.4,747.9,627.4), new cjs.Rectangle(-202.6,-284.1,747.9,638.1), new cjs.Rectangle(-202.6,-294.7,747.9,648.7), new cjs.Rectangle(-202.6,-304.9,747.9,658.9), new cjs.Rectangle(-202.6,-315,747.9,669), new cjs.Rectangle(-202.6,-324.8,747.9,678.8), new cjs.Rectangle(-202.6,-334.4,747.9,688.4), new cjs.Rectangle(-202.6,-344,747.9,698), new cjs.Rectangle(-202.6,-214.4,747.9,568.4)];


(lib.anim_pryanik5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 5
	this.instance = new lib.egg();
	this.instance.setTransform(175.5,-149.5,1,1,90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.flour1();
	this.instance_1.setTransform(170.5,-28.5);

	this.instance_2 = new lib.flour1();
	this.instance_2.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 2
	this.instance_3 = new lib.butter3();
	this.instance_3.setTransform(305.5,276.4,1,1,30);

	this.instance_4 = new lib.shugar1();
	this.instance_4.setTransform(439,256.2);

	this.instance_5 = new lib.butter1();
	this.instance_5.setTransform(245.2,247.3);

	this.instance_6 = new lib.flour();
	this.instance_6.setTransform(-138.8,253.4);

	this.instance_7 = new lib.spoon_inv();
	this.instance_7.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 4
	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(400.8,52,0.708,0.708);

	this.instance_10 = new lib.forma();
	this.instance_10.setTransform(496.8,4,0.708,0.708);

	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_12 = new lib.skalka();
	this.instance_12.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,568.4);
p.frameBounds = [rect];


(lib.anim_pryanik4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 5
	this.instance = new lib.egg();
	this.instance.setTransform(13.5,251.8,0.54,0.54);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,rotation:90,x:175.5,y:-149.5},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.flour1();
	this.instance_1.setTransform(170.5,-28.5);

	this.instance_2 = new lib.flour1();
	this.instance_2.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 2
	this.instance_3 = new lib.butter3();
	this.instance_3.setTransform(305.5,276.4,1,1,30);

	this.instance_4 = new lib.shugar1();
	this.instance_4.setTransform(439,256.2);

	this.instance_5 = new lib.butter1();
	this.instance_5.setTransform(245.2,247.3);

	this.instance_6 = new lib.flour();
	this.instance_6.setTransform(-138.8,253.4);

	this.instance_7 = new lib.spoon_inv();
	this.instance_7.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

	// Слой 4
	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(400.8,52,0.708,0.708);

	this.instance_10 = new lib.forma();
	this.instance_10.setTransform(496.8,4,0.708,0.708);

	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_12 = new lib.skalka();
	this.instance_12.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,568.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_pryanik3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 6
	this.instance = new lib.flour1();
	this.instance.setTransform(170.5,-28.5);

	this.instance_1 = new lib.flour1();
	this.instance_1.setTransform(182.5,-85.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 2
	this.instance_2 = new lib.butter3();
	this.instance_2.setTransform(305.5,276.4,1,1,30);

	this.instance_3 = new lib.shugar1();
	this.instance_3.setTransform(439,256.2);

	this.instance_4 = new lib.butter1();
	this.instance_4.setTransform(245.2,247.3);

	this.instance_5 = new lib.eggs();
	this.instance_5.setTransform(10.7,259.7);

	this.instance_6 = new lib.flour();
	this.instance_6.setTransform(-138.8,253.4);

	this.instance_7 = new lib.spoon_inv();
	this.instance_7.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

	// Слой 1
	this.instance_8 = new lib.plate();
	this.instance_8.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

	// Слой 4
	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(400.8,52,0.708,0.708);

	this.instance_10 = new lib.forma();
	this.instance_10.setTransform(496.8,4,0.708,0.708);

	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_12 = new lib.skalka();
	this.instance_12.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,568.4);
p.frameBounds = [rect];


(lib.anim_pryanik2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_79 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Слой 5
	this.instance = new lib.sovok1();
	this.instance.setTransform(-48,156,0.6,0.6);

	this.instance_1 = new lib.sovok2();
	this.instance_1.setTransform(-106,184.1,0.6,0.6,15);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true,rotation:15,x:-106,y:184.1},8).wait(18).to({_off:false,scaleX:0.96,scaleY:0.96,rotation:-15,x:219.4,y:-79.9},7).to({scaleX:0.6,scaleY:0.6,rotation:0,x:-48,y:156},8).to({_off:true,rotation:15,x:-106,y:184.1},8).wait(18).to({_off:false,scaleX:0.96,scaleY:0.96,rotation:-15,x:219.4,y:-164.9},7).to({rotation:51.7,x:393.1,y:-89.2,alpha:0.012},4).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:false},8).to({scaleX:0.96,scaleY:0.96,x:261.4,y:-79.9},18).to({_off:true,rotation:-15,x:219.4},7).wait(8).to({_off:false,scaleX:0.6,scaleY:0.6,rotation:15,x:-106,y:184.1},8).to({scaleX:0.96,scaleY:0.96,x:244.4,y:-145.9},18).to({_off:true,rotation:-15,x:219.4,y:-164.9},7).wait(6));

	// Слой 6
	this.instance_2 = new lib.flour1();
	this.instance_2.setTransform(170.5,-28.5);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(33).to({_off:false},0).wait(47));

	// Слой 7
	this.instance_3 = new lib.flour1();
	this.instance_3.setTransform(182.5,-85.5);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(74).to({_off:false},0).wait(6));

	// Слой 2
	this.instance_4 = new lib.butter3();
	this.instance_4.setTransform(305.5,276.4,1,1,30);

	this.instance_5 = new lib.shugar1();
	this.instance_5.setTransform(439,256.2);

	this.instance_6 = new lib.butter1();
	this.instance_6.setTransform(245.2,247.3);

	this.instance_7 = new lib.eggs();
	this.instance_7.setTransform(10.7,259.7);

	this.instance_8 = new lib.flour();
	this.instance_8.setTransform(-138.8,253.4);

	this.instance_9 = new lib.spoon_inv();
	this.instance_9.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(80));

	// Слой 1
	this.instance_10 = new lib.plate();
	this.instance_10.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(80));

	// Слой 4
	this.instance_11 = new lib.forma();
	this.instance_11.setTransform(400.8,52,0.708,0.708);

	this.instance_12 = new lib.forma();
	this.instance_12.setTransform(496.8,4,0.708,0.708);

	this.instance_13 = new lib.forma();
	this.instance_13.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_14 = new lib.skalka();
	this.instance_14.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,568.4);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-202.6,-227.4,747.9,581.4), new cjs.Rectangle(-202.6,-248.3,747.9,602.3), new cjs.Rectangle(-202.6,-245.1,747.9,599.1), new cjs.Rectangle(-202.6,-241.7,747.9,595.7), new cjs.Rectangle(-202.6,-237.7,747.9,591.7), new cjs.Rectangle(-202.6,-240.4,747.9,594.4), new cjs.Rectangle(-202.6,-249.7,747.9,603.7), new cjs.Rectangle(-202.6,-258.7,747.9,612.7), new cjs.Rectangle(-202.6,-267.3,747.9,621.3), new cjs.Rectangle(-202.6,-228.8,747.9,582.8), new cjs.Rectangle(-202.6,-233.3,747.9,587.3), new cjs.Rectangle(-202.6,-228.8,747.9,582.8), rect=new cjs.Rectangle(-202.6,-214.4,747.9,568.4), rect];


(lib.anim_pryanik1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.butter3();
	this.instance.setTransform(305.5,276.4,1,1,30);

	this.instance_1 = new lib.shugar1();
	this.instance_1.setTransform(439,256.2);

	this.instance_2 = new lib.butter1();
	this.instance_2.setTransform(245.2,247.3);

	this.instance_3 = new lib.eggs();
	this.instance_3.setTransform(10.7,259.7);

	this.instance_4 = new lib.flour();
	this.instance_4.setTransform(-138.8,253.4);

	this.instance_5 = new lib.spoon_inv();
	this.instance_5.setTransform(130.9,269.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 1
	this.instance_6 = new lib.plate();
	this.instance_6.setTransform(176,-32,0.901,0.901);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 4
	this.instance_7 = new lib.forma();
	this.instance_7.setTransform(400.8,52,0.708,0.708);

	this.instance_8 = new lib.forma();
	this.instance_8.setTransform(496.8,4,0.708,0.708);

	this.instance_9 = new lib.forma();
	this.instance_9.setTransform(423.5,-99.9,0.708,0.708);

	this.instance_10 = new lib.skalka();
	this.instance_10.setTransform(-93,-31.9,1,1,-60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-202.6,-214.4,747.9,568.4);
p.frameBounds = [rect];


(lib.anim_gnom48 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_32 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(32).call(this.frame_32).wait(1));

	// Слой 2
	this.instance = new lib.nose();
	this.instance.setTransform(385.5,86);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(19).to({x:159.8,y:7.6},13).wait(1));

	// Слой 10
	this.instance_1 = new lib.glue2();
	this.instance_1.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:126.3,x:121.8,y:-31.8},10).to({scaleX:0.38},2).to({scaleX:0.45},3).to({rotation:43.8,x:-20.1,y:-22.8,alpha:0.012},9).to({_off:true},1).wait(8));

	// Слой 4
	this.instance_2 = new lib.kley2();
	this.instance_2.setTransform(161.3,7.4,0.481,0.481);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(12).to({_off:false},0).to({_off:true},20).wait(1));

	// Слой 5
	this.instance_3 = new lib.sock4_5();
	this.instance_3.setTransform(159.4,-96,0.731,0.875);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(33));

	// Слой 7
	this.instance_4 = new lib.gb();
	this.instance_4.setTransform(161,52.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(33));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-196.6,636.1,335);
p.frameBounds = [rect, new cjs.Rectangle(-208.4,-196.6,610.9,335), new cjs.Rectangle(-181.6,-196.6,584.1,335), new cjs.Rectangle(-153,-196.6,555.5,335), new cjs.Rectangle(-122.7,-196.6,525.2,335), new cjs.Rectangle(-90.7,-196.6,493.2,335), new cjs.Rectangle(-57,-196.6,459.5,335), new cjs.Rectangle(-29.5,-196.6,432,335), new cjs.Rectangle(-1.9,-196.6,404.4,335), new cjs.Rectangle(27.4,-196.6,375.1,335), new cjs.Rectangle(58.4,-196.6,344.1,335), new cjs.Rectangle(59.7,-196.6,342.8,335), new cjs.Rectangle(60.9,-196.6,341.6,335), new cjs.Rectangle(60.2,-196.6,342.3,335), new cjs.Rectangle(59.4,-196.6,343.1,335), new cjs.Rectangle(58.4,-196.6,344.1,335), new cjs.Rectangle(41.8,-196.6,360.7,335), new cjs.Rectangle(26.7,-196.6,375.8,335), new cjs.Rectangle(13.2,-196.6,389.3,335), new cjs.Rectangle(1,-196.6,401.5,335), new cjs.Rectangle(-18.6,-196.6,403.7,335), new cjs.Rectangle(-36.6,-196.6,404.4,335), new cjs.Rectangle(-52.9,-196.6,403.3,335), new cjs.Rectangle(-67.5,-196.6,400.6,335), new cjs.Rectangle(-80.8,-196.6,396.5,335), new cjs.Rectangle(81,-196.6,217.4,335), new cjs.Rectangle(81,-196.6,200,335), new cjs.Rectangle(81,-196.6,182.7,335), new cjs.Rectangle(81,-196.6,165.3,335), rect=new cjs.Rectangle(81,-196.6,160,335), rect, rect, rect];


(lib.anim_gnom47 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.nose();
	this.instance.setTransform(385.5,86);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 10
	this.instance_1 = new lib.glue2();
	this.instance_1.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 5
	this.instance_2 = new lib.sock4_5();
	this.instance_2.setTransform(159.4,-96,0.731,0.875);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 7
	this.instance_3 = new lib.gb();
	this.instance_3.setTransform(161,52.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-196.6,636.1,335);
p.frameBounds = [rect];


(lib.anim_gnom46 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 2
	this.instance = new lib.nose();
	this.instance.setTransform(596.5,50);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:385.5,y:86,alpha:1},14).wait(1));

	// Слой 10
	this.instance_1 = new lib.glue2();
	this.instance_1.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Слой 5
	this.instance_2 = new lib.sock4_5();
	this.instance_2.setTransform(174.5,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:0.92,scaleY:0.92,x:157.4,y:-184},8).to({scaleX:0.73,scaleY:0.88,x:159.4,y:-96},6).wait(1));

	// Слой 7
	this.instance_3 = new lib.gb();
	this.instance_3.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:161,y:52.2},8).wait(7));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-140,847.1,301.4);
p.frameBounds = [rect, new cjs.Rectangle(-233.6,-158.7,832.1,317.2), new cjs.Rectangle(-233.6,-177.4,816.9,333), new cjs.Rectangle(-233.6,-196.1,801.9,348.8), new cjs.Rectangle(-233.6,-214.8,786.8,364.6), new cjs.Rectangle(-233.6,-233.5,771.8,380.5), new cjs.Rectangle(-233.6,-252.2,756.7,396.3), new cjs.Rectangle(-233.6,-270.9,741.6,412.1), new cjs.Rectangle(-233.6,-289.6,726.6,428), new cjs.Rectangle(-233.6,-274.1,711.5,412.4), new cjs.Rectangle(-233.6,-258.6,696.4,396.9), new cjs.Rectangle(-233.6,-243.1,681.3,381.4), new cjs.Rectangle(-233.6,-227.6,666.3,365.9), new cjs.Rectangle(-233.6,-212.1,651.2,350.4), new cjs.Rectangle(-233.6,-196.6,636.1,335)];


(lib.anim_gnom45 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.glue2();
	this.instance.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 5
	this.instance_1 = new lib.sock4_5();
	this.instance_1.setTransform(174.5,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-140,499.1,301.4);
p.frameBounds = [rect];


(lib.anim_gnom44 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Слой 10
	this.instance = new lib.glue2();
	this.instance.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(15));

	// Слой 5
	this.instance_1 = new lib.sock4_5();
	this.instance_1.setTransform(174.5,-41,1,1.148);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10).to({_off:false},0).to({scaleY:1,y:-25,alpha:1},3).wait(2));

	// Слой 4
	this.instance_2 = new lib.sock4_3();
	this.instance_2.setTransform(135.5,-51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:1.22,x:175.5,y:-46.5},10).to({scaleX:1.17,scaleY:0.76,x:173.5,y:-34.5},3).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_3 = new lib.kley2();
	this.instance_3.setTransform(378.8,-67.6,0.469,1,19.2,0,0,0,-2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:157.8,y:-72.6},10).to({alpha:0.012},3).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_4 = new lib.kley2();
	this.instance_4.setTransform(410.3,-65.1,0.377,1,-15.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({x:189.3,y:-70.1},10).to({alpha:0.012},3).to({_off:true},1).wait(1));

	// Слой 8
	this.instance_5 = new lib.kley2();
	this.instance_5.setTransform(354.3,15.4,0.507,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({x:133.3,y:10.4},10).to({alpha:0.012},3).to({_off:true},1).wait(1));

	// Слой 9
	this.instance_6 = new lib.kley2();
	this.instance_6.setTransform(434.3,13.4,0.584,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({x:213.3,y:8.4},10).to({alpha:0.012},3).to({_off:true},1).wait(1));

	// Слой 11
	this.instance_7 = new lib.karton_6();
	this.instance_7.setTransform(395.5,-21);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).to({x:174.5,y:-26},10).to({alpha:0.012},3).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_8 = new lib.gb();
	this.instance_8.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-186.5,720.1,347.9);
p.frameBounds = [rect, new cjs.Rectangle(-233.6,-186,698,347.4), new cjs.Rectangle(-233.6,-185.5,675.9,346.9), new cjs.Rectangle(-233.6,-185,653.8,346.4), new cjs.Rectangle(-233.6,-184.5,631.7,345.9), new cjs.Rectangle(-233.6,-184,609.6,345.4), new cjs.Rectangle(-233.6,-183.5,587.5,344.9), new cjs.Rectangle(-233.6,-183,565.4,344.4), new cjs.Rectangle(-233.6,-182.5,543.3,343.9), new cjs.Rectangle(-233.6,-182,521.2,343.4), new cjs.Rectangle(-233.6,-181.5,503.1,342.9), new cjs.Rectangle(-233.6,-166.7,501.1,328), new cjs.Rectangle(-233.6,-151.9,499.1,313.2), new cjs.Rectangle(-233.6,-141,499.1,302.4), new cjs.Rectangle(-233.6,-140,499.1,301.4)];


(lib.anim_gnom43 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.glue2();
	this.instance.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.sock4_3();
	this.instance_1.setTransform(135.5,-51.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.kley2();
	this.instance_2.setTransform(378.8,-67.6,0.469,1,19.2,0,0,0,-2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.kley2();
	this.instance_3.setTransform(410.3,-65.1,0.377,1,-15.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 8
	this.instance_4 = new lib.kley2();
	this.instance_4.setTransform(354.3,15.4,0.507,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 9
	this.instance_5 = new lib.kley2();
	this.instance_5.setTransform(434.3,13.4,0.584,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.karton_6();
	this.instance_6.setTransform(395.5,-21);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.gb();
	this.instance_7.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-186.5,720.1,347.9);
p.frameBounds = [rect];


(lib.anim_gnom42 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 10
	this.instance = new lib.glue2();
	this.instance.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(10));

	// Слой 5
	this.instance_1 = new lib.sock4_1();
	this.instance_1.setTransform(100.7,-52.6,1,1,178.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:180.5,x:101.7},8).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_2 = new lib.sock4_3();
	this.instance_2.setTransform(135.5,-51.5,0.39,1);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:1,alpha:1},9).wait(1));

	// Слой 2
	this.instance_3 = new lib.kley2();
	this.instance_3.setTransform(378.8,-67.6,0.469,1,19.2,0,0,0,-2);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 6
	this.instance_4 = new lib.kley2();
	this.instance_4.setTransform(410.3,-65.1,0.377,1,-15.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

	// Слой 8
	this.instance_5 = new lib.kley2();
	this.instance_5.setTransform(354.3,15.4,0.507,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(10));

	// Слой 9
	this.instance_6 = new lib.kley2();
	this.instance_6.setTransform(434.3,13.4,0.584,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(10));

	// Слой 11
	this.instance_7 = new lib.karton_6();
	this.instance_7.setTransform(395.5,-21);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(10));

	// Слой 7
	this.instance_8 = new lib.gb();
	this.instance_8.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-188.6,720.1,350);
p.frameBounds = [rect, new cjs.Rectangle(-233.6,-188.3,720.1,349.7), new cjs.Rectangle(-233.6,-188.2,720.1,349.5), new cjs.Rectangle(-233.6,-188,720.1,349.3), new cjs.Rectangle(-233.6,-187.8,720.1,349.2), rect=new cjs.Rectangle(-233.6,-187.6,720.1,349), rect, new cjs.Rectangle(-233.6,-187.8,720.1,349.1), new cjs.Rectangle(-233.6,-188,720.1,349.3), new cjs.Rectangle(-233.6,-186.5,720.1,347.9)];


(lib.anim_gnom41 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.glue2();
	this.instance.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.kley2();
	this.instance_1.setTransform(378.8,-67.6,0.469,1,19.2,0,0,0,-2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.kley2();
	this.instance_2.setTransform(410.3,-65.1,0.377,1,-15.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.kley2();
	this.instance_3.setTransform(354.3,15.4,0.507,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 9
	this.instance_4 = new lib.kley2();
	this.instance_4.setTransform(434.3,13.4,0.584,1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 5
	this.instance_5 = new lib.sock4_1();
	this.instance_5.setTransform(100.7,-52.6,1,1,178.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 11
	this.instance_6 = new lib.karton_6();
	this.instance_6.setTransform(395.5,-21);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.gb();
	this.instance_7.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-188.6,720.1,350);
p.frameBounds = [rect];


(lib.anim_gnom40 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_8 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(8).call(this.frame_8).wait(1));

	// Слой 10
	this.instance = new lib.glue2();
	this.instance.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9));

	// Слой 2
	this.instance_1 = new lib.kley2();
	this.instance_1.setTransform(340.3,-85.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({regY:-2,scaleX:0.47,rotation:19.2,x:378.8,y:-67.6},8).wait(1));

	// Слой 6
	this.instance_2 = new lib.kley2();
	this.instance_2.setTransform(451.3,-65.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({scaleX:0.38,rotation:-15.9,x:410.3,y:-65.1},8).wait(1));

	// Слой 8
	this.instance_3 = new lib.kley2();
	this.instance_3.setTransform(321.3,7.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:0.51,x:354.3,y:15.4},8).wait(1));

	// Слой 9
	this.instance_4 = new lib.kley2();
	this.instance_4.setTransform(449.3,2.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({scaleX:0.58,x:434.3,y:13.4},8).wait(1));

	// Слой 5
	this.instance_5 = new lib.sock4_1();
	this.instance_5.setTransform(100.7,-52.6,1,1,178.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9));

	// Слой 11
	this.instance_6 = new lib.karton_6();
	this.instance_6.setTransform(395.5,-21);
	this.instance_6.alpha = 0.012;
	this.instance_6._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(3).to({_off:false},0).to({alpha:1},5).wait(1));

	// Слой 4
	this.instance_7 = new lib.karton_5_1();
	this.instance_7.setTransform(390.5,-24,1,1,179);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(4).to({scaleX:0.58,scaleY:0.95,alpha:0.012},4).wait(1));

	// Слой 7
	this.instance_8 = new lib.gb();
	this.instance_8.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(9));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-188.6,760.2,350);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-233.6,-188.6,746.2,350), new cjs.Rectangle(-233.6,-188.6,732.3,350), rect=new cjs.Rectangle(-233.6,-188.6,720.1,350), rect];


(lib.anim_gnom39 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 10
	this.instance = new lib.glue2();
	this.instance.setTransform(-179.1,64.2,0.45,0.45,31.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.kley2();
	this.instance_1.setTransform(340.3,-85.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.kley2();
	this.instance_2.setTransform(451.3,-65.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 8
	this.instance_3 = new lib.kley2();
	this.instance_3.setTransform(321.3,7.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 9
	this.instance_4 = new lib.kley2();
	this.instance_4.setTransform(449.3,2.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// Слой 5
	this.instance_5 = new lib.sock4_1();
	this.instance_5.setTransform(100.7,-52.6,1,1,178.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// Слой 4
	this.instance_6 = new lib.karton_5_1();
	this.instance_6.setTransform(390.5,-24,1,1,179);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 7
	this.instance_7 = new lib.gb();
	this.instance_7.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-233.6,-188.6,760.2,350);
p.frameBounds = [rect];


(lib.anim_gnom38 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_69 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(69).call(this.frame_69).wait(1));

	// Слой 10
	this.instance = new lib.glue2();
	this.instance.setTransform(197.8,-31.6,0.594,0.594,62);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:112.7,x:258.8,y:-128.6},5).to({x:385.8,y:-113.6},8).to({x:266.8,y:-63.6},11).to({x:256.8,y:23.4},9).to({x:327.8,y:-58.6},11).to({x:401.8,y:-3.6},12).to({x:420.8,y:37.4},8).to({scaleX:0.45,scaleY:0.45,rotation:31.3,x:-179.1,y:64.2},5).wait(1));

	// Слой 2
	this.instance_1 = new lib.kley2();
	this.instance_1.setTransform(340.3,-85.6);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(5).to({_off:false},0).to({alpha:1},24).wait(41));

	// Слой 6
	this.instance_2 = new lib.kley2();
	this.instance_2.setTransform(451.3,-65.6);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(17).to({_off:false},0).to({alpha:1},23).wait(30));

	// Слой 8
	this.instance_3 = new lib.kley2();
	this.instance_3.setTransform(321.3,7.4);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(34).to({_off:false},0).to({alpha:1},18).wait(18));

	// Слой 9
	this.instance_4 = new lib.kley2();
	this.instance_4.setTransform(449.3,2.4);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(45).to({_off:false},0).to({alpha:1},16).wait(9));

	// Слой 5
	this.instance_5 = new lib.sock4_1();
	this.instance_5.setTransform(100.7,-52.6,1,1,178.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(70));

	// Слой 4
	this.instance_6 = new lib.karton_5_1();
	this.instance_6.setTransform(390.5,-24,1,1,179);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(70));

	// Слой 7
	this.instance_7 = new lib.gb();
	this.instance_7.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(70));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-188.6,646.6,350);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-120,-193,646.6,354.4), new cjs.Rectangle(-120,-190.9,646.6,352.2), new cjs.Rectangle(-120,-189,646.6,350.4), rect=new cjs.Rectangle(-120,-188.6,646.6,350), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-124.9,-188.6,651.4,350), new cjs.Rectangle(-233.6,-188.6,760.2,350)];


(lib.anim_gnom37 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 10
	this.instance = new lib.glue2();
	this.instance.setTransform(-137.2,252.4,0.594,0.594);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:62,x:197.8,y:-31.6},9).wait(1));

	// Слой 5
	this.instance_1 = new lib.sock4_1();
	this.instance_1.setTransform(100.7,-52.6,1,1,178.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 4
	this.instance_2 = new lib.karton_5_1();
	this.instance_2.setTransform(390.5,-24,1,1,179);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 7
	this.instance_3 = new lib.gb();
	this.instance_3.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-175.2,-188.6,701.8,517);
p.frameBounds = [rect, new cjs.Rectangle(-146.7,-188.6,673.3,489.4), new cjs.Rectangle(-120,-188.6,646.6,460.7), new cjs.Rectangle(-120,-188.6,646.6,430.8), new cjs.Rectangle(-120,-188.6,646.6,399.7), new cjs.Rectangle(-120,-188.6,646.6,367.3), rect=new cjs.Rectangle(-120,-188.6,646.6,350), rect, rect, rect];


(lib.anim_gnom36 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 5
	this.instance = new lib.sock4_1();
	this.instance.setTransform(100.7,-52.6,1,1,178.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.karton_5_1();
	this.instance_1.setTransform(390.5,-24,1,1,179);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.glue1_inv();
	this.instance_3.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172,-188.6,698.6,521.1);
p.frameBounds = [rect];


(lib.anim_gnom35 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_40 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(40).call(this.frame_40).wait(1));

	// Слой 9
	this.instance = new lib.scrissor();
	this.instance.setTransform(184.6,-163.6,1.329,1.329,161.6);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(31).to({_off:false},0).to({x:339.6,y:-101.6,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 8
	this.instance_1 = new lib.scrissors2();
	this.instance_1.setTransform(43.3,66.8,0.704,0.704,79.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:178.3,y:-156.2},30).to({_off:true},1).wait(10));

	// Слой 5
	this.instance_2 = new lib.sock4_1();
	this.instance_2.setTransform(135.7,-73.6,1,1,15.2);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({alpha:1},30).to({rotation:178.5,x:100.7,y:-52.6},10).wait(1));

	// Слой 2
	this.instance_3 = new lib.sock4_2();
	this.instance_3.setTransform(145.9,-60,1,1,15.2);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({alpha:1},30).to({rotation:43.2,x:214.9,y:66,alpha:0.012},7).to({_off:true},1).wait(3));

	// Слой 6
	this.instance_4 = new lib.sock2_1();
	this.instance_4.setTransform(142.2,-65.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({_off:true},30).wait(11));

	// Слой 4
	this.instance_5 = new lib.karton_5_1();
	this.instance_5.setTransform(390.5,-24,1,1,179);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(41));

	// Слой 7
	this.instance_6 = new lib.gb();
	this.instance_6.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(41));

	// Слой 10
	this.instance_7 = new lib.glue1_inv();
	this.instance_7.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172,-215.5,698.6,547.9);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-172,-222.8,698.6,555.2), new cjs.Rectangle(-172,-230.2,698.6,562.7), new cjs.Rectangle(-172,-237.6,698.6,570.1), new cjs.Rectangle(-172,-257.7,698.6,590.1), new cjs.Rectangle(-172,-257.7,698.6,590.2), new cjs.Rectangle(-172,-239,698.6,571.4), new cjs.Rectangle(-172,-231.2,698.6,563.7), new cjs.Rectangle(-172,-223.5,698.6,555.9), new cjs.Rectangle(-172,-215.7,698.6,548.2), new cjs.Rectangle(-172,-208,698.6,540.4), new cjs.Rectangle(-172,-200.2,698.6,532.7), new cjs.Rectangle(-172,-192.7,698.6,525.2), new cjs.Rectangle(-172,-196.3,698.6,528.8), new cjs.Rectangle(-172,-188.6,698.6,521.1)];


(lib.anim_gnom34 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.scrissor();
	this.instance.setTransform(43.3,68.7,1.205,1.205,143.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.karton_5_1();
	this.instance_1.setTransform(390.5,-24,1,1,179);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(142.2,-65.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.glue1_inv();
	this.instance_4.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172,-215.5,698.6,547.9);
p.frameBounds = [rect];


(lib.anim_gnom33 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 11
	this.instance = new lib.scrissor();
	this.instance.setTransform(43.3,-140.6,1.205,1.205,69.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:143.4,y:68.7},9).wait(1));

	// Слой 4
	this.instance_1 = new lib.karton_5_1();
	this.instance_1.setTransform(256.5,-36,1,1,179);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:390.5,y:-24},9).wait(1));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:142.2,y:-65.7},9).wait(1));

	// Слой 10
	this.instance_4 = new lib.glue1_inv();
	this.instance_4.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,585.6,586.9);
p.frameBounds = [rect, new cjs.Rectangle(-172,-249.9,579.4,582.3), new cjs.Rectangle(-172,-245.6,594.3,578.1), new cjs.Rectangle(-172,-241.3,609.2,573.7), new cjs.Rectangle(-172,-236.9,624.1,569.3), new cjs.Rectangle(-172,-232.6,639,565.1), new cjs.Rectangle(-172,-228.3,653.9,560.7), new cjs.Rectangle(-172,-223.9,668.7,556.3), new cjs.Rectangle(-172,-219.6,683.6,552.1), new cjs.Rectangle(-172,-215.5,698.6,547.9)];


(lib.anim_gnom32 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 11
	this.instance = new lib.scrissor();
	this.instance.setTransform(43.3,-140.6,1.205,1.205,69.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.karton_5_1();
	this.instance_1.setTransform(256.5,-36,1,1,179);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.glue1_inv();
	this.instance_4.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,585.6,586.9);
p.frameBounds = [rect];


(lib.anim_gnom31 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_71 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(71).call(this.frame_71).wait(1));

	// Слой 2
	this.instance = new lib.karton_5_2();
	this.instance.setTransform(254.5,-114);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(7).to({_off:false},0).wait(44).to({y:-290,alpha:0.012},8).to({_off:true},1).wait(12));

	// Слой 5
	this.instance_1 = new lib.scrissors2();
	this.instance_1.setTransform(358.3,-176,0.68,0.68,-115.4);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(8).to({_off:false},0).to({rotation:-78.5,x:306.3,y:-77},19).to({rotation:-3,x:263.3,y:-20},6).to({x:176.3,y:-131.9},17).to({_off:true},1).wait(21));

	// Слой 11
	this.instance_2 = new lib.scrissor();
	this.instance_2.setTransform(465.3,-64.6,1.339,1.339,-52.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:-45.1,x:365.3,y:-184.6},7).to({_off:true},1).wait(43).to({_off:false,scaleX:1.21,scaleY:1.21,rotation:69.5,x:160.3,y:-145.6},0).to({x:43.3,y:-140.6},8).wait(13));

	// Слой 8
	this.instance_3 = new lib.karton_4();
	this.instance_3.setTransform(256.3,-50.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({_off:true},50).wait(22));

	// Слой 4
	this.instance_4 = new lib.karton_5_1();
	this.instance_4.setTransform(256.5,-36);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(7).to({_off:false},0).wait(52).to({rotation:179},12).wait(1));

	// Слой 7
	this.instance_5 = new lib.gb();
	this.instance_5.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(72));

	// Слой 6
	this.instance_6 = new lib.sock2_1();
	this.instance_6.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(72));

	// Слой 10
	this.instance_7 = new lib.glue1_inv();
	this.instance_7.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(72));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,767.5,586.9);
p.frameBounds = [rect, new cjs.Rectangle(-193,-254.5,709.2,586.9), new cjs.Rectangle(-193,-254.5,696,586.9), new cjs.Rectangle(-193,-254.5,683,586.9), new cjs.Rectangle(-193,-254.5,669.7,586.9), new cjs.Rectangle(-193,-254.5,656.3,586.9), new cjs.Rectangle(-193,-254.5,643.2,586.9), new cjs.Rectangle(-193,-296.3,670,628.8), new cjs.Rectangle(-193,-277.8,660.6,610.3), new cjs.Rectangle(-193,-254.5,622.8,586.9), new cjs.Rectangle(-193,-254.5,621.1,586.9), new cjs.Rectangle(-193,-254.5,619.2,586.9), new cjs.Rectangle(-193,-254.5,617.4,586.9), new cjs.Rectangle(-193,-254.5,615.4,586.9), new cjs.Rectangle(-193,-254.5,613.3,586.9), new cjs.Rectangle(-193,-254.5,611.3,586.9), new cjs.Rectangle(-193,-254.5,609,586.9), new cjs.Rectangle(-193,-254.5,606.6,586.9), new cjs.Rectangle(-193,-254.5,604.2,586.9), new cjs.Rectangle(-193,-254.5,601.7,586.9), new cjs.Rectangle(-193,-254.5,599,586.9), new cjs.Rectangle(-193,-254.5,596.3,586.9), new cjs.Rectangle(-193,-254.5,593.5,586.9), new cjs.Rectangle(-193,-254.5,590.7,586.9), new cjs.Rectangle(-193,-254.5,587.7,586.9), new cjs.Rectangle(-193,-254.5,584.6,586.9), new cjs.Rectangle(-193,-254.5,583.5,586.9), new cjs.Rectangle(-193,-254.5,593.2,586.9), rect=new cjs.Rectangle(-193,-254.5,583.5,586.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-193,-271.5,583.5,604), new cjs.Rectangle(-193,-293.5,583.5,626), new cjs.Rectangle(-193,-315.5,583.5,648), new cjs.Rectangle(-193,-337.5,583.5,670), new cjs.Rectangle(-193,-359.5,583.5,692), new cjs.Rectangle(-193,-254.5,609.7,586.9), new cjs.Rectangle(-193,-254.5,625.4,586.9), new cjs.Rectangle(-193,-254.5,629.2,586.9), new cjs.Rectangle(-193,-254.5,620.9,586.9), new cjs.Rectangle(-193,-254.5,600.9,586.9), new cjs.Rectangle(-193,-254.5,571.1,586.9), new cjs.Rectangle(-193,-254.5,599.2,586.9), new cjs.Rectangle(-193,-254.5,619.8,586.9), new cjs.Rectangle(-193,-254.5,628.9,586.9), new cjs.Rectangle(-193,-254.5,626,586.9), new cjs.Rectangle(-193,-254.5,611,586.9), new cjs.Rectangle(-193,-254.5,585.6,586.9)];


(lib.anim_gnom30 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 8
	this.instance = new lib.karton_4();
	this.instance.setTransform(256.3,-50.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 11
	this.instance_1 = new lib.scrissor();
	this.instance_1.setTransform(465.3,-64.6,1.339,1.339,-52.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.glue1_inv();
	this.instance_4.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,767.5,586.9);
p.frameBounds = [rect];


(lib.anim_gnom29 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_120 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(120).call(this.frame_120).wait(1));

	// Слой 8
	this.instance = new lib.karton_4();
	this.instance.setTransform(256.3,-50.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(121));

	// Слой 11
	this.instance_1 = new lib.scrissor();
	this.instance_1.setTransform(401.3,-85.6,1.339,1.339,-68.7);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(111).to({_off:false},0).to({rotation:-52.8,x:465.3,y:-64.6},9).wait(1));

	// Слой 9
	this.instance_2 = new lib.scrissors2();
	this.instance_2.setTransform(410.3,-66,0.688,0.688,-117);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:-97.5,x:395.3,y:10},9).to({rotation:-65.5,x:348.3,y:72},10).to({rotation:-25.8,x:254.3,y:103},10).to({rotation:6.4,x:173.3,y:78.8},10).to({rotation:33.7,x:118.3,y:13.8},11).to({rotation:59.4,x:106,y:-59.2},9).to({rotation:90.6,x:123,y:-124.2},10).to({rotation:122.1,x:185,y:-185.2},10).to({rotation:160.1,x:276,y:-203.2},11).to({rotation:181.8,x:354,y:-161.2},9).to({rotation:225.8,x:404,y:-85.2},11).to({_off:true},1).wait(10));

	// Слой 5
	this.instance_3 = new lib.karton_3_1();
	this.instance_3.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(111).to({x:305.3,y:157.4,alpha:0.012},8).to({_off:true},1).wait(1));

	// Слой 7
	this.instance_4 = new lib.gb();
	this.instance_4.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(121));

	// Слой 6
	this.instance_5 = new lib.sock2_1();
	this.instance_5.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(121));

	// Слой 10
	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(121));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,715,586.9);
p.frameBounds = [rect, new cjs.Rectangle(-193,-254.5,676,586.9), new cjs.Rectangle(-193,-254.5,675.6,586.9), new cjs.Rectangle(-193,-254.5,675,586.9), new cjs.Rectangle(-193,-254.5,674.3,586.9), new cjs.Rectangle(-193,-254.5,673.6,586.9), new cjs.Rectangle(-193,-254.5,672.6,586.9), new cjs.Rectangle(-193,-254.5,671.6,586.9), new cjs.Rectangle(-193,-254.5,670.5,586.9), new cjs.Rectangle(-193,-254.5,680.4,586.9), new cjs.Rectangle(-193,-254.5,665,586.9), new cjs.Rectangle(-193,-254.5,660.5,586.9), new cjs.Rectangle(-193,-254.5,655.8,586.9), new cjs.Rectangle(-193,-254.5,650.7,586.9), rect=new cjs.Rectangle(-193,-254.5,648.3,586.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-193,-301.3,648.3,633.7), rect=new cjs.Rectangle(-193,-254.5,648.3,586.9), rect, rect, rect, new cjs.Rectangle(-193,-255.7,648.3,588.2), new cjs.Rectangle(-193,-260.3,648.3,592.8), new cjs.Rectangle(-193,-264.9,648.3,597.3), new cjs.Rectangle(-193,-268.9,648.3,601.3), new cjs.Rectangle(-193,-273,648.3,605.5), new cjs.Rectangle(-193,-276.6,648.3,609.1), new cjs.Rectangle(-193,-309.2,648.3,641.6), new cjs.Rectangle(-193,-276.6,648.3,609), new cjs.Rectangle(-193,-272.8,648.3,605.2), new cjs.Rectangle(-193,-269,648.3,601.4), new cjs.Rectangle(-193,-265,648.3,597.4), new cjs.Rectangle(-193,-260.8,648.3,593.2), new cjs.Rectangle(-193,-256.5,648.3,588.9), rect=new cjs.Rectangle(-193,-254.5,648.3,586.9), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-193,-254.5,715.3,586.9), new cjs.Rectangle(-193,-254.5,692.1,586.9), new cjs.Rectangle(-193,-254.5,655.2,586.9), new cjs.Rectangle(-193,-254.5,662.1,586.9), new cjs.Rectangle(-193,-254.5,669,586.9), new cjs.Rectangle(-193,-254.5,676.8,586.9), new cjs.Rectangle(-193,-254.5,685.9,586.9), new cjs.Rectangle(-193,-254.5,695.1,586.9), new cjs.Rectangle(-193,-254.5,704.2,586.9), new cjs.Rectangle(-193,-254.5,713.2,586.9), new cjs.Rectangle(-193,-254.5,767.5,586.9)];


(lib.anim_gnom28 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.scrissor();
	this.instance.setTransform(410.4,-58.3,1.233,1.233,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.karton_3();
	this.instance_1.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.glue1_inv();
	this.instance_4.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,700.7,586.9);
p.frameBounds = [rect];


(lib.anim_gnom27 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.scrissor();
	this.instance.setTransform(111.4,268.7,1.076,1.076,60);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.23,scaleY:1.23,rotation:-59,x:410.4,y:-58.3},9).wait(1));

	// Слой 2
	this.instance_1 = new lib.karton_3();
	this.instance_1.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 10
	this.instance_4 = new lib.glue1_inv();
	this.instance_4.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,648.3,612.2);
p.frameBounds = [rect, rect=new cjs.Rectangle(-193,-254.5,648.3,586.9), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-193,-254.5,700.7,586.9)];


(lib.anim_gnom26 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.karton_3();
	this.instance.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.gb();
	this.instance_1.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.sock2_1();
	this.instance_2.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.glue1_inv();
	this.instance_4.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,648.3,612.2);
p.frameBounds = [rect];


(lib.anim_gnom25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// Слой 4
	this.instance = new lib.pencil();
	this.instance.setTransform(462,-125,0.506,0.388,0,50.5,-129.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:410,y:-217},8).to({x:327,y:-104},18).to({x:243,y:-212},22).to({x:504,y:-51,alpha:0.012},10).to({_off:true},1).wait(1));

	// Слой 2
	this.instance_1 = new lib.karton_3();
	this.instance_1.setTransform(250.3,-49.6);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(8).to({_off:false},0).to({alpha:1},40).wait(12));

	// Слой 5
	this.instance_2 = new lib.karton_2();
	this.instance_2.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},48).wait(12));

	// Слой 7
	this.instance_3 = new lib.gb();
	this.instance_3.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(60));

	// Слой 6
	this.instance_4 = new lib.sock2_1();
	this.instance_4.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(60));

	// Слой 10
	this.instance_5 = new lib.scrissor();
	this.instance_5.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,732.7,612.2);
p.frameBounds = [rect, new cjs.Rectangle(-193,-254.5,726.2,612.2), new cjs.Rectangle(-193,-254.5,719.7,612.2), new cjs.Rectangle(-193,-254.5,713.2,612.2), new cjs.Rectangle(-193,-254.5,706.7,612.2), new cjs.Rectangle(-193,-254.5,700.2,612.2), new cjs.Rectangle(-193,-259.7,693.7,617.5), new cjs.Rectangle(-193,-271.2,687.2,629), new cjs.Rectangle(-193,-283,680.7,640.7), new cjs.Rectangle(-193,-276.4,676.1,634.2), new cjs.Rectangle(-193,-270.2,671.5,627.9), new cjs.Rectangle(-193,-263.9,666.8,621.6), new cjs.Rectangle(-193,-257.6,662.2,615.3), new cjs.Rectangle(-193,-254.5,657.6,612.2), new cjs.Rectangle(-193,-254.5,653,612.2), new cjs.Rectangle(-193,-254.5,648.4,612.2), rect=new cjs.Rectangle(-193,-254.5,648.3,612.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-193,-258.1,648.3,615.8), new cjs.Rectangle(-193,-263,648.3,620.7), new cjs.Rectangle(-193,-267.9,648.3,625.7), new cjs.Rectangle(-193,-272.8,648.3,630.6), new cjs.Rectangle(-193,-278,648.3,635.7), new cjs.Rectangle(-193,-261.7,648.3,619.4), rect=new cjs.Rectangle(-193,-254.5,648.3,612.2), rect, rect, rect, new cjs.Rectangle(-193,-254.5,670.3,612.2), new cjs.Rectangle(-193,-254.5,696.4,612.2), new cjs.Rectangle(-193,-254.5,722.5,612.2), new cjs.Rectangle(-193,-254.5,748.6,612.2), new cjs.Rectangle(-193,-254.5,774.7,612.2), new cjs.Rectangle(-193,-254.5,648.3,612.2)];


(lib.anim_gnom24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.pencil();
	this.instance.setTransform(462,-125,0.506,0.388,0,50.5,-129.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 5
	this.instance_1 = new lib.karton_2();
	this.instance_1.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_5 = new lib.glue1_inv();
	this.instance_5.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,732.7,612.2);
p.frameBounds = [rect];


(lib.anim_gnom23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_79 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Слой 4
	this.instance = new lib.pencil();
	this.instance.setTransform(462,-125,0.506,0.388,0,50.5,-129.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:412,y:-214},10).to({x:328,y:-243},8).to({x:233,y:-203},8).to({x:193,y:-111},7).to({x:228,y:-17},9).to({x:282,y:17},9).to({x:342,y:24},7).to({x:406,y:1},8).to({x:453,y:-59},8).to({x:462,y:-125},5).wait(1));

	// Слой 5
	this.instance_1 = new lib.karton_2();
	this.instance_1.setTransform(250.3,-49.6);
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:1},79).wait(1));

	// Слой 2
	this.instance_2 = new lib.karton_1();
	this.instance_2.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},79).wait(1));

	// Слой 7
	this.instance_3 = new lib.gb();
	this.instance_3.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(80));

	// Слой 6
	this.instance_4 = new lib.sock2_1();
	this.instance_4.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(80));

	// Слой 10
	this.instance_5 = new lib.scrissor();
	this.instance_5.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5}]}).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,732.7,612.2);
p.frameBounds = [rect, new cjs.Rectangle(-193,-254.5,727.7,612.2), new cjs.Rectangle(-193,-254.5,722.7,612.2), new cjs.Rectangle(-193,-254.5,717.7,612.2), new cjs.Rectangle(-193,-254.5,712.7,612.2), new cjs.Rectangle(-193,-254.5,707.7,612.2), new cjs.Rectangle(-193,-254.5,702.7,612.2), new cjs.Rectangle(-193,-254.5,697.7,612.2), new cjs.Rectangle(-193,-261.9,692.7,619.7), new cjs.Rectangle(-193,-270.8,687.7,628.6), new cjs.Rectangle(-193,-280,682.7,637.7), new cjs.Rectangle(-193,-283.3,672.2,641.1), new cjs.Rectangle(-193,-287,661.7,644.7), new cjs.Rectangle(-193,-290.6,651.2,648.3), new cjs.Rectangle(-193,-294.2,648.3,652), new cjs.Rectangle(-193,-297.8,648.3,655.6), new cjs.Rectangle(-193,-301.5,648.3,659.2), new cjs.Rectangle(-193,-305.1,648.3,662.8), new cjs.Rectangle(-193,-309,648.3,666.7), new cjs.Rectangle(-193,-303.7,648.3,661.5), new cjs.Rectangle(-193,-298.7,648.3,656.5), new cjs.Rectangle(-193,-293.7,648.3,651.5), new cjs.Rectangle(-193,-288.7,648.3,646.5), new cjs.Rectangle(-193,-283.7,648.3,641.5), new cjs.Rectangle(-193,-278.7,648.3,636.5), new cjs.Rectangle(-193,-273.7,648.3,631.5), new cjs.Rectangle(-193,-269,648.3,626.7), new cjs.Rectangle(-193,-255.6,648.3,613.4), rect=new cjs.Rectangle(-193,-254.5,648.3,612.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-193,-254.5,652.7,612.2), new cjs.Rectangle(-193,-254.5,660.7,612.2), new cjs.Rectangle(-193,-254.5,668.7,612.2), new cjs.Rectangle(-193,-254.5,676.7,612.2), new cjs.Rectangle(-193,-254.5,682.6,612.2), new cjs.Rectangle(-193,-254.5,688.5,612.2), new cjs.Rectangle(-193,-254.5,694.4,612.2), new cjs.Rectangle(-193,-254.5,700.2,612.2), new cjs.Rectangle(-193,-254.5,706.1,612.2), new cjs.Rectangle(-193,-254.5,712,612.2), new cjs.Rectangle(-193,-254.5,717.9,612.2), new cjs.Rectangle(-193,-254.5,723.7,612.2), new cjs.Rectangle(-193,-254.5,725.5,612.2), new cjs.Rectangle(-193,-254.5,727.3,612.2), new cjs.Rectangle(-193,-254.5,729.1,612.2), new cjs.Rectangle(-193,-254.5,730.9,612.2), new cjs.Rectangle(-193,-254.5,732.7,612.2)];


(lib.anim_gnom22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.pencil();
	this.instance.setTransform(462,-125,0.506,0.388,0,50.5,-129.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.karton_1();
	this.instance_1.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_5 = new lib.glue1_inv();
	this.instance_5.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,732.7,612.2);
p.frameBounds = [rect];


(lib.anim_gnom21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.pencil();
	this.instance.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewX:50.5,skewY:-129.5,x:462,y:-125},9).wait(1));

	// Слой 2
	this.instance_1 = new lib.karton_1();
	this.instance_1.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 7
	this.instance_2 = new lib.gb();
	this.instance_2.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 10
	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_5 = new lib.glue1_inv();
	this.instance_5.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,648.3,612.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-193,-254.5,686.8,612.2), new cjs.Rectangle(-193,-254.5,732.7,612.2)];


(lib.anim_gnom20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.karton_1();
	this.instance.setTransform(250.3,-49.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.gb();
	this.instance_1.setTransform(-40,75.2,0.792,0.792);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.sock2_1();
	this.instance_2.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.pencil();
	this.instance_4.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_5 = new lib.glue1_inv();
	this.instance_5.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,648.3,612.2);
p.frameBounds = [rect];


(lib.anim_gnom19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 2
	this.instance = new lib.karton_1();
	this.instance.setTransform(629.3,-49.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:250.3,alpha:1},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.gb();
	this.instance_1.setTransform(171,43.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:0.79,scaleY:0.79,x:-40,y:75.2},9).wait(1));

	// Слой 6
	this.instance_2 = new lib.sock2_1();
	this.instance_2.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.pencil();
	this.instance_4.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_5 = new lib.glue1_inv();
	this.instance_5.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,1027.3,612.2);
p.frameBounds = [rect, new cjs.Rectangle(-193,-254.5,985.2,612.2), new cjs.Rectangle(-193,-254.5,943.1,612.2), new cjs.Rectangle(-193,-254.5,901,612.2), new cjs.Rectangle(-193,-254.5,858.9,612.2), new cjs.Rectangle(-193,-254.5,816.8,612.2), new cjs.Rectangle(-193,-254.5,774.7,612.2), new cjs.Rectangle(-193,-254.5,732.6,612.2), new cjs.Rectangle(-193,-254.5,690.4,612.2), new cjs.Rectangle(-193,-254.5,648.3,612.2)];


(lib.anim_gnom18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.beard();
	this.instance.setTransform(171,42.2,1.578,1.578);

	this.instance_1 = new lib.sock3_2();
	this.instance_1.setTransform(169.5,50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 6
	this.instance_2 = new lib.sock2_1();
	this.instance_2.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.pencil();
	this.instance_4.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_5 = new lib.glue1_inv();
	this.instance_5.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,465,612.2);
p.frameBounds = [rect];


(lib.anim_gnom17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_17 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(17).call(this.frame_17).wait(1));

	// Слой 2
	this.instance = new lib.beard();
	this.instance.setTransform(426.9,250.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1.58,scaleY:1.58,x:171,y:42.2},7).to({rotation:9.7},3).to({rotation:-7.2},3).to({rotation:0},4).wait(1));

	// Слой 4
	this.instance_1 = new lib.kley2();
	this.instance_1.setTransform(167.7,58.4,2.136,2.136);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},17).wait(1));

	// Слой 7
	this.instance_2 = new lib.ribbon2_j();
	this.instance_2.setTransform(168.3,-9.6,1.208,0.579);

	this.instance_3 = new lib.sock3_2();
	this.instance_3.setTransform(169.5,50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(18));

	// Слой 6
	this.instance_4 = new lib.sock2_1();
	this.instance_4.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(18));

	// Слой 10
	this.instance_5 = new lib.scrissor();
	this.instance_5.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_6 = new lib.pencil();
	this.instance_6.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_7 = new lib.glue1_inv();
	this.instance_7.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(18));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect, new cjs.Rectangle(-193,-254.5,652.6,612.2), new cjs.Rectangle(-193,-254.5,621.3,612.2), new cjs.Rectangle(-193,-254.5,590,612.2), new cjs.Rectangle(-193,-254.5,558.8,612.2), new cjs.Rectangle(-193,-254.5,527.5,612.2), new cjs.Rectangle(-193,-254.5,496.2,612.2), new cjs.Rectangle(-193,-254.5,465,612.2), new cjs.Rectangle(-193,-254.5,470.6,612.2), new cjs.Rectangle(-193,-254.5,476.2,612.2), new cjs.Rectangle(-193,-254.5,481.7,612.2), new cjs.Rectangle(-193,-254.5,472.3,612.2), new cjs.Rectangle(-193,-254.5,467.8,612.2), new cjs.Rectangle(-193,-254.5,477.7,612.2), new cjs.Rectangle(-193,-254.5,474.5,612.2), new cjs.Rectangle(-193,-254.5,471.3,612.2), new cjs.Rectangle(-193,-254.5,468.2,612.2), new cjs.Rectangle(-193,-254.5,465,612.2)];


(lib.anim_gnom16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.kley2();
	this.instance.setTransform(167.7,58.4,2.136,2.136);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 7
	this.instance_1 = new lib.ribbon2_j();
	this.instance_1.setTransform(168.3,-9.6,1.208,0.579);

	this.instance_2 = new lib.sock3_2();
	this.instance_2.setTransform(169.5,50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 10
	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_5 = new lib.pencil();
	this.instance_5.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_6 = new lib.beard();
	this.instance_6.setTransform(426.9,250.6);

	this.instance_7 = new lib.glue1_inv();
	this.instance_7.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect];


(lib.anim_gnom15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_79 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(79).call(this.frame_79).wait(1));

	// Слой 2
	this.instance = new lib.glue2();
	this.instance.setTransform(15.8,26.4,0.594,0.594,62);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:113.5,x:58.8,y:-6.6},10).to({x:150.8,y:-0.6},13).to({x:66.8,y:30.4},16).to({x:167.8,y:46.4},18).to({x:79.8,y:82.4},15).to({rotation:0,x:-137.2,y:252.4},6).to({_off:true},1).wait(1));

	// Слой 4
	this.instance_1 = new lib.kley2();
	this.instance_1.setTransform(167.7,58.4,2.136,2.136);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10).to({_off:false},0).to({alpha:1},62).wait(8));

	// Слой 7
	this.instance_2 = new lib.ribbon2_j();
	this.instance_2.setTransform(168.3,-9.6,1.208,0.579);

	this.instance_3 = new lib.sock3_2();
	this.instance_3.setTransform(169.5,50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_3},{t:this.instance_2}]}).wait(80));

	// Слой 6
	this.instance_4 = new lib.sock2_1();
	this.instance_4.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(80));

	// Слой 10
	this.instance_5 = new lib.scrissor();
	this.instance_5.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_6 = new lib.pencil();
	this.instance_6.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_7 = new lib.beard();
	this.instance_7.setTransform(426.9,250.6);

	this.instance_8 = new lib.glue1_inv();
	this.instance_8.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]},79).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_gnom14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 2
	this.instance = new lib.glue2();
	this.instance.setTransform(-137.2,252.4,0.594,0.594);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:62,x:15.8,y:26.4},9).wait(1));

	// Слой 7
	this.instance_1 = new lib.ribbon2_j();
	this.instance_1.setTransform(168.3,-9.6,1.208,0.579);

	this.instance_2 = new lib.sock3_2();
	this.instance_2.setTransform(169.5,50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(10));

	// Слой 10
	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_5 = new lib.pencil();
	this.instance_5.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_6 = new lib.beard();
	this.instance_6.setTransform(426.9,250.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_gnom13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 7
	this.instance = new lib.ribbon2_j();
	this.instance.setTransform(168.3,-9.6,1.208,0.579);

	this.instance_1 = new lib.sock3_2();
	this.instance_1.setTransform(169.5,50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 6
	this.instance_2 = new lib.sock2_1();
	this.instance_2.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.pencil();
	this.instance_4.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_5 = new lib.beard();
	this.instance_5.setTransform(426.9,250.6);

	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect];


(lib.anim_gnom12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_17 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(17).call(this.frame_17).wait(1));

	// Слой 5
	this.instance = new lib.ribbon2_j();
	this.instance.setTransform(167.3,-35.6,1.353,1.3);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(7).to({_off:false},0).to({y:-7.6},7).to({scaleX:1.21,scaleY:0.58,x:168.3,y:-9.6},3).wait(1));

	// Слой 4
	this.instance_1 = new lib.ribbon_j();
	this.instance_1.setTransform(305.9,14.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({scaleX:1.42,x:166.9,y:-54.1},6).to({_off:true},1).wait(11));

	// Слой 7
	this.instance_2 = new lib.sock3_2();
	this.instance_2.setTransform(169.5,50);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).wait(4));

	// Слой 6
	this.instance_3 = new lib.sock2_1();
	this.instance_3.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(18));

	// Слой 2
	this.instance_4 = new lib.sock3_1();
	this.instance_4.setTransform(173.5,49);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({_off:true},14).wait(4));

	// Слой 10
	this.instance_5 = new lib.scrissor();
	this.instance_5.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_6 = new lib.pencil();
	this.instance_6.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_7 = new lib.beard();
	this.instance_7.setTransform(426.9,250.6);

	this.instance_8 = new lib.glue1_inv();
	this.instance_8.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5}]}).wait(18));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_gnom11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 4
	this.instance = new lib.ribbon_j();
	this.instance.setTransform(305.9,14.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 6
	this.instance_1 = new lib.sock2_1();
	this.instance_1.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 2
	this.instance_2 = new lib.sock3_1();
	this.instance_2.setTransform(173.5,49);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.pencil();
	this.instance_4.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_5 = new lib.beard();
	this.instance_5.setTransform(426.9,250.6);

	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect];


(lib.anim_gnom10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 4
	this.instance = new lib.ribbon_j();
	this.instance.setTransform(288.9,269.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:305.9,y:14.9},9).wait(1));

	// Слой 6
	this.instance_1 = new lib.sock2_1();
	this.instance_1.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10));

	// Слой 2
	this.instance_2 = new lib.sock3_1();
	this.instance_2.setTransform(173.5,49);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.pencil();
	this.instance_4.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_5 = new lib.beard();
	this.instance_5.setTransform(426.9,250.6);

	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_gnom9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 6
	this.instance = new lib.sock2_1();
	this.instance.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.instance_1 = new lib.sock3_1();
	this.instance_1.setTransform(173.5,49);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 10
	this.instance_2 = new lib.scrissor();
	this.instance_2.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_3 = new lib.pencil();
	this.instance_3.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_4 = new lib.beard();
	this.instance_4.setTransform(426.9,250.6);

	this.instance_5 = new lib.ribbon_j();
	this.instance_5.setTransform(288.9,269.9);

	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect];


(lib.anim_gnom8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_40 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(40).call(this.frame_40).wait(1));

	// Слой 6
	this.instance = new lib.sock2_1();
	this.instance.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41));

	// Слой 2
	this.instance_1 = new lib.sock3_1();
	this.instance_1.setTransform(173.5,49);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(22).to({_off:false},0).to({alpha:1},5).wait(14));

	// Слой 5
	this.instance_2 = new lib.sock2_2();
	this.instance_2.setTransform(178,31,1,1,55.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(22).to({scaleX:0.88,scaleY:0.97,rotation:0,skewX:55.8,skewY:51,x:173,y:33.4},5).to({_off:true},1).wait(13));

	// Слой 1
	this.instance_3 = new lib.vata();
	this.instance_3.setTransform(344.9,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:170.9,y:-194},11).to({scaleX:0.53,x:171.9,y:-137},7).to({scaleY:0.71,x:170.9,y:-44},9).to({scaleX:0.67,x:171.9,y:12},7).to({scaleY:0.54,x:176.9,y:32},5).to({_off:true},1).wait(1));

	// Слой 10
	this.instance_4 = new lib.scrissor();
	this.instance_4.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_5 = new lib.pencil();
	this.instance_5.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_6 = new lib.beard();
	this.instance_6.setTransform(426.9,250.6);

	this.instance_7 = new lib.ribbon_j();
	this.instance_7.setTransform(288.9,269.9);

	this.instance_8 = new lib.glue1_inv();
	this.instance_8.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-193,-257.2,683.9,615), new cjs.Rectangle(-193,-269.8,683.9,627.5), new cjs.Rectangle(-193,-282.3,683.9,640.1), new cjs.Rectangle(-193,-294.9,683.9,652.6), new cjs.Rectangle(-193,-307.4,683.9,665.2), new cjs.Rectangle(-193,-320,683.9,677.7), new cjs.Rectangle(-193,-311.8,683.9,669.6), new cjs.Rectangle(-193,-303.7,683.9,661.4), new cjs.Rectangle(-193,-295.5,683.9,653.3), new cjs.Rectangle(-193,-287.4,683.9,645.2), new cjs.Rectangle(-193,-279.3,683.9,637), new cjs.Rectangle(-193,-271.1,683.9,628.8), new cjs.Rectangle(-193,-263,683.9,620.7), rect=new cjs.Rectangle(-193,-254.5,683.9,612.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_gnom7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 6
	this.instance = new lib.sock2_1();
	this.instance.setTransform(-105.8,-104.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 5
	this.instance_1 = new lib.sock2_2();
	this.instance_1.setTransform(178,31,1,1,55.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.vata();
	this.instance_2.setTransform(344.9,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.pencil();
	this.instance_4.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_5 = new lib.beard();
	this.instance_5.setTransform(426.9,250.6);

	this.instance_6 = new lib.ribbon_j();
	this.instance_6.setTransform(288.9,269.9);

	this.instance_7 = new lib.glue1_inv();
	this.instance_7.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-193,-254.5,683.9,612.2);
p.frameBounds = [rect];


(lib.anim_gnom6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 6
	this.instance = new lib.sock2_1();
	this.instance.setTransform(-2.8,-111.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:-105.8,y:-104.7},9).wait(1));

	// Слой 5
	this.instance_1 = new lib.sock2_2();
	this.instance_1.setTransform(145.9,87,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({rotation:55.8,x:178,y:31},9).wait(1));

	// Слой 1
	this.instance_2 = new lib.vata();
	this.instance_2.setTransform(344.9,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(10));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.pencil();
	this.instance_4.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_5 = new lib.beard();
	this.instance_5.setTransform(426.9,250.6);

	this.instance_6 = new lib.ribbon_j();
	this.instance_6.setTransform(288.9,269.9);

	this.instance_7 = new lib.glue1_inv();
	this.instance_7.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172,-261.5,662.9,619.2);
p.frameBounds = [rect, new cjs.Rectangle(-172,-260.4,662.9,618.2), new cjs.Rectangle(-172,-259.7,662.9,617.4), new cjs.Rectangle(-172,-258.9,662.9,616.6), new cjs.Rectangle(-172,-258.1,662.9,615.8), new cjs.Rectangle(-172,-257.3,662.9,615.1), new cjs.Rectangle(-172,-256.6,662.9,614.3), new cjs.Rectangle(-172,-255.8,662.9,613.5), new cjs.Rectangle(-181.1,-255,672,612.8), new cjs.Rectangle(-193,-254.5,683.9,612.2)];


(lib.anim_gnom5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 6
	this.instance = new lib.sock2_1();
	this.instance.setTransform(-2.8,-111.7,1,1,15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 5
	this.instance_1 = new lib.sock2_2();
	this.instance_1.setTransform(145.9,87,1,1,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 1
	this.instance_2 = new lib.vata();
	this.instance_2.setTransform(344.9,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 10
	this.instance_3 = new lib.scrissor();
	this.instance_3.setTransform(111.4,268.7,1.076,1.076,60);

	this.instance_4 = new lib.pencil();
	this.instance_4.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_5 = new lib.beard();
	this.instance_5.setTransform(426.9,250.6);

	this.instance_6 = new lib.ribbon_j();
	this.instance_6.setTransform(288.9,269.9);

	this.instance_7 = new lib.glue1_inv();
	this.instance_7.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172,-261.5,662.9,619.2);
p.frameBounds = [rect];


(lib.anim_gnom4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_23 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(23).call(this.frame_23).wait(1));

	// Слой 2
	this.instance = new lib.scrissors2();
	this.instance.setTransform(121,-41,0.664,0.664,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({x:55,y:41},15).wait(9));

	// Слой 7
	this.instance_1 = new lib.scrissor();
	this.instance_1.setTransform(-73.6,94,1.232,1.232,-30);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(16).to({_off:false},0).to({scaleX:1.08,scaleY:1.08,rotation:60,x:111.4,y:268.7},6).to({_off:true},1).wait(1));

	// Слой 6
	this.instance_2 = new lib.sock2_1();
	this.instance_2.setTransform(26.5,-82.7);
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({alpha:1},15).to({rotation:15,x:-2.8,y:-111.7},4).wait(5));

	// Слой 5
	this.instance_3 = new lib.sock2_2();
	this.instance_3.setTransform(123.9,62);
	this.instance_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({alpha:1},15).to({rotation:-15,x:145.9,y:87},4).wait(5));

	// Слой 4
	this.instance_4 = new lib.sock1();
	this.instance_4.setTransform(101,-35.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({_off:true},15).wait(9));

	// Слой 1
	this.instance_5 = new lib.vata();
	this.instance_5.setTransform(344.9,-56);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(24));

	// Слой 10
	this.instance_6 = new lib.pencil();
	this.instance_6.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_7 = new lib.beard();
	this.instance_7.setTransform(426.9,250.6);

	this.instance_8 = new lib.ribbon_j();
	this.instance_8.setTransform(288.9,269.9);

	this.instance_9 = new lib.glue1_inv();
	this.instance_9.setTransform(-131,253.9);

	this.instance_10 = new lib.scrissor();
	this.instance_10.setTransform(111.4,268.7,1.076,1.076,60);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6}]}).to({state:[{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_10}]},23).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172,-223.7,662.9,556.1);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-175.4,-233.9,666.3,566.3), new cjs.Rectangle(-172,-243.6,662.9,576.1), new cjs.Rectangle(-172,-252.8,662.9,585.2), rect=new cjs.Rectangle(-172,-261.5,662.9,593.9), rect, rect, rect=new cjs.Rectangle(-172,-261.5,662.9,619.2), rect];


(lib.anim_gnom3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.scrissor();
	this.instance.setTransform(172,-65.9,1.376,1.376,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.vata();
	this.instance_1.setTransform(344.9,-56);

	this.instance_2 = new lib.sock1();
	this.instance_2.setTransform(101,-35.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(1));

	// Слой 10
	this.instance_3 = new lib.pencil();
	this.instance_3.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_4 = new lib.beard();
	this.instance_4.setTransform(426.9,250.6);

	this.instance_5 = new lib.ribbon_j();
	this.instance_5.setTransform(288.9,269.9);

	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172,-222.4,662.9,554.8);
p.frameBounds = [rect];


(lib.anim_gnom2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// Слой 2
	this.instance = new lib.scrissor();
	this.instance.setTransform(140,283.9,1.376,1.376);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-15,x:172,y:-65.9},9).wait(1));

	// Слой 1
	this.instance_1 = new lib.vata();
	this.instance_1.setTransform(344.9,-56);

	this.instance_2 = new lib.sock1();
	this.instance_2.setTransform(101,-35.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_2},{t:this.instance_1}]}).wait(10));

	// Слой 10
	this.instance_3 = new lib.pencil();
	this.instance_3.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_4 = new lib.beard();
	this.instance_4.setTransform(426.9,250.6);

	this.instance_5 = new lib.ribbon_j();
	this.instance_5.setTransform(288.9,269.9);

	this.instance_6 = new lib.glue1_inv();
	this.instance_6.setTransform(-131,253.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3}]}).wait(10));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172,-222.4,662.9,579.3);
p.frameBounds = [rect, rect=new cjs.Rectangle(-172,-222.4,662.9,554.8), rect, rect, rect, rect, rect, rect, rect, rect];


(lib.anim_gnom1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.vata();
	this.instance.setTransform(344.9,-56);

	this.instance_1 = new lib.sock1();
	this.instance_1.setTransform(101,-35.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 10
	this.instance_2 = new lib.pencil();
	this.instance_2.setTransform(-21,260,0.506,0.388,0,135,-45);

	this.instance_3 = new lib.beard();
	this.instance_3.setTransform(426.9,250.6);

	this.instance_4 = new lib.ribbon_j();
	this.instance_4.setTransform(288.9,269.9);

	this.instance_5 = new lib.glue1_inv();
	this.instance_5.setTransform(-131,253.9);

	this.instance_6 = new lib.scrissor();
	this.instance_6.setTransform(140,283.9,1.376,1.376);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-172,-222.4,662.9,579.3);
p.frameBounds = [rect];


(lib.accessory_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.667,0.667,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// logo
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600.1,300.1,0.5,0.5,0,0,0,0.1,0.1);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(9).to({_off:false},0).to({regX:0,regY:0,scaleX:1,scaleY:1,x:600,y:300,alpha:1},10).wait(9).to({scaleX:0.5,scaleY:0.5,alpha:0.012},11).to({_off:true},1).wait(20));

	// curtain_1
	this.instance_1 = new lib.curtain_1_mc();
	this.instance_1.setTransform(-1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({x:0},18).wait(9).to({x:-1000},30).wait(2));

	// curtain_2
	this.instance_2 = new lib.curtain_2_mc();
	this.instance_2.setTransform(1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1).to({x:0},18).wait(9).to({x:1000},30).wait(2));

	// bg
	this.instance_3 = new lib.curtain_3_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).wait(9).to({_off:true},1).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1000,0,3200,600);
p.frameBounds = [rect, rect, new cjs.Rectangle(-944.4,0,3088.9,600), new cjs.Rectangle(-888.9,0,2977.8,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-777.7,0,2755.5,600), new cjs.Rectangle(-722.2,0,2644.4,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-611.1,0,2422.2,600), new cjs.Rectangle(-555.5,0,2311.1,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-444.4,0,2088.9,600), new cjs.Rectangle(-388.9,0,1977.8,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-277.7,0,1755.5,600), new cjs.Rectangle(-222.2,0,1644.5,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-111.1,0,1422.2,600), new cjs.Rectangle(-55.5,0,1311.1,600), rect=new cjs.Rectangle(0,0,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-33.3,0,1266.7,600), new cjs.Rectangle(-66.6,0,1333.3,600), new cjs.Rectangle(-100,0,1400,600), new cjs.Rectangle(-133.3,0,1466.7,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-200,0,1600,600), new cjs.Rectangle(-233.3,0,1666.7,600), new cjs.Rectangle(-266.6,0,1733.3,600), new cjs.Rectangle(-300,0,1800,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-366.6,0,1933.3,600), new cjs.Rectangle(-400,0,2000,600), new cjs.Rectangle(-433.3,0,2066.7,600), new cjs.Rectangle(-466.6,0,2133.3,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-533.3,0,2266.7,600), new cjs.Rectangle(-566.6,0,2333.3,600), new cjs.Rectangle(-600,0,2400,600), new cjs.Rectangle(-633.3,0,2466.7,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-700,0,2600,600), new cjs.Rectangle(-733.3,0,2666.7,600), new cjs.Rectangle(-766.6,0,2733.3,600), new cjs.Rectangle(-800,0,2800,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-866.6,0,2933.3,600), new cjs.Rectangle(-900,0,3000,600), new cjs.Rectangle(-933.3,0,3066.7,600), new cjs.Rectangle(-966.6,0,3133.3,600), rect=new cjs.Rectangle(-1000,0,3200,600), rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_3_mc();
	this.instance.setTransform(200,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(50,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(46.3,106.8,302.5,181.5), new cjs.Rectangle(35.2,97.1,309.9,186), new cjs.Rectangle(16.7,81.1,322.2,193.4), new cjs.Rectangle(-9.3,58.6,339.5,203.7), new cjs.Rectangle(-42.6,29.7,361.7,217.1), new cjs.Rectangle(-83.3,-5.5,388.9,233.4), new cjs.Rectangle(-131.4,-47.2,421,252.6), new cjs.Rectangle(-187,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.snowfall_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 1.1
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		var container_mc = this.container_mc;
		container_mc.gotoAndStop(0);
		var _containerBounds_rect = container_mc.getBounds();
		/*
		константы
		*/
		var _SPEED_NUM = 0.75;
		var _CURRENT_NUM = 0.25;
		var _BUBBLE_DIAMETER_NUM = 50;
		/*
		создаём n-ое количество пузырей
		*/
		_createSnowflakesFunc(15);
		/*
		функция, создающая пузыри
		*/
		function _createSnowflakesFunc(snowflakes_num) 
		{
			/*
			переменные
			*/
			var randomScale_num;
			var i = 0;
			/*
			цикл
			*/
			while (i < snowflakes_num) 
			{
				/*
				создаём пузырь
				*/
				var snowflake_mc = new lib.Snowflake();
				container_mc.addChild(snowflake_mc);
				snowflake_mc.gotoAndStop(0);
				snowflake_mc.gotoAndStop(Math.ceil(Math.random() * snowflake_mc.totalFrames));
				snowflake_mc.rad = Math.random() * _CURRENT_NUM - Math.random() * _CURRENT_NUM;
				randomScale_num = Math.random() * (1 - 0.5) + 0.5;
				snowflake_mc.scaleX = randomScale_num;
				snowflake_mc.scaleY = randomScale_num;
				snowflake_mc.alpha = randomScale_num;
				snowflake_mc.x = Math.random() * _containerBounds_rect.width;
				snowflake_mc.y = Math.random() * _containerBounds_rect.height;
				snowflake_mc.addEventListener("tick", _onTickSnowflakeFunc, false);
				/*
				обновление итератора
				*/
				i++;
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickSnowflakeFunc(event)
		{
			/*
			получаем пузырь
			*/
			var target_mc = event.target;
			//target_mc.gotoAndStop(0);
			/*
			обновляем координаты
			*/
			target_mc.x -= target_mc.rad;
			target_mc.y += _SPEED_NUM;
			target_mc.rotation += 0.3;
			/*
			если пузырь уходит за границы, то исправляем это
			*/
			if (target_mc.y >= _containerBounds_rect.height)
			{
				target_mc.y = _BUBBLE_DIAMETER_NUM;
			}
			if (target_mc.x >= _containerBounds_rect.width - _BUBBLE_DIAMETER_NUM)
			{
				target_mc.x = 1;
			}
			if (target_mc.x <= 0)
			{
				target_mc.x = _containerBounds_rect.width - _BUBBLE_DIAMETER_NUM;
			}
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// snowfall
	this.instance = new lib.Snowflake();
	this.instance.setTransform(400,650);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// container
	this.container_mc = new lib.snowfall_2_mc();
	this.container_mc.setTransform(0,-50);

	this.timeline.addTween(cjs.Tween.get(this.container_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-50,800,730);
p.frameBounds = [rect];


(lib.radio_button_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_3_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_2_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40.5);
p.frameBounds = [rect];


(lib.radio_button_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_1_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_0_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.gravity_explosion_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// container
	this.example_mc = new lib.ParticleGravityExplosionMC();

	this.timeline.addTween(cjs.Tween.get(this.example_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.sound_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_4_mc();
	this.instance.setTransform(7,0,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.sound_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.sound_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();
	this.instance.setTransform(0,0,1.167,1.167);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1.33,scaleY:1.33},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40,-40,80,80)];


(lib.play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({x:5},5).to({x:-5},10).to({x:0},5).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97,-96.4,193.6,193), new cjs.Rectangle(-98,-95.9,194.1,192), new cjs.Rectangle(-99,-95.4,194.6,191), new cjs.Rectangle(-100,-95,195,190), new cjs.Rectangle(-99,-95,194,190), new cjs.Rectangle(-98,-95,193,190), new cjs.Rectangle(-97,-95,192,190), new cjs.Rectangle(-96,-95,191,190), new cjs.Rectangle(-95,-95,190,190)];


(lib.photo_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.photo_3_mc();
	this.instance.setTransform(-25,25,1,1,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({scaleX:1.2,scaleY:1.2,x:-35,y:35},20).to({scaleX:1,scaleY:1,x:-25,y:25},10).wait(1));

	// animation
	this.instance_1 = new lib.photo_3_mc();
	this.instance_1.setTransform(-25,-25,1,1,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({scaleX:1.2,scaleY:1.2,x:-35,y:-35},20).to({scaleX:1,scaleY:1,x:-25,y:-25},10).wait(1));

	// animation
	this.instance_2 = new lib.photo_3_mc();
	this.instance_2.setTransform(25,25,1,1,90);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(59).to({regX:2.5,regY:-2.5,scaleX:1.2,scaleY:1.2,x:38,y:38},20).to({regX:0,regY:0,scaleX:1,scaleY:1,x:25,y:25},10).wait(1));

	// animation
	this.instance_3 = new lib.photo_3_mc();
	this.instance_3.setTransform(25,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(59).to({scaleX:1.2,scaleY:1.2,x:35,y:-35},20).to({scaleX:1,scaleY:1,x:25,y:-25},10).wait(1));

	// graph
	this.instance_4 = new lib.photo_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(59).to({scaleX:1.33,scaleY:1.33},10).to({scaleX:1,scaleY:1},20).wait(1));

	// graph
	this.instance_5 = new lib.photo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect];


(lib.next_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.next_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(34).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-96.4,-96.4,193,193), new cjs.Rectangle(-95.9,-95.9,192,192), new cjs.Rectangle(-95.4,-95.4,191,191), new cjs.Rectangle(-95,-95,190,190)];


(lib.more_games_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_7_mc();
	this.instance.setTransform(97.9,45,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_1 = new lib.more_games_7_mc();
	this.instance_1.setTransform(127.2,56.6,1.553,1.553,0,0,0,3.5,3.9);

	this.instance_2 = new lib.more_games_7_mc();
	this.instance_2.setTransform(117.9,50.5,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_3 = new lib.more_games_7_mc();
	this.instance_3.setTransform(26.9,80,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_4 = new lib.more_games_7_mc();
	this.instance_4.setTransform(56.4,108.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_5 = new lib.more_games_7_mc();
	this.instance_5.setTransform(71.4,113.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_6 = new lib.more_games_11_mc();
	this.instance_6.setTransform(94.6,90.6,0.964,0.964,-15,0,0,22.1,10);

	this.instance_7 = new lib.more_games_13_mc();
	this.instance_7.setTransform(16,64.1,0.987,0.987,60,0,0,11.8,12);

	this.instance_8 = new lib.more_games_13_mc();
	this.instance_8.setTransform(64,100.6,1.051,1.051,0,0,0,11.9,11.9);

	this.instance_9 = new lib.more_games_12_img();
	this.instance_9.setTransform(10.7,37.7);

	this.instance_10 = new lib.more_games_14_mc();
	this.instance_10.setTransform(82,109.1,0.929,0.929,180,0,0,8.3,13.3);

	this.instance_11 = new lib.more_games_9_mc();
	this.instance_11.setTransform(79.8,80.3,1,1,0,0,0,41.1,30);

	this.instance_12 = new lib.more_games_15_mc();
	this.instance_12.setTransform(81.5,45.2,2.743,2.743,0,0,0,3.8,3.8);

	this.instance_13 = new lib.more_games_14_mc();
	this.instance_13.setTransform(53.4,48.6,1.196,1.196,150,0,0,8.3,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_14 = new lib.more_games_11_img();
	this.instance_14.setTransform(95,33.3,0.897,0.897,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 2
	this.instance_15 = new lib.more_games_4_img();
	this.instance_15.setTransform(26.4,5.4,0.339,0.339,-15);

	this.instance_16 = new lib.more_games_5_img();
	this.instance_16.setTransform(98.4,5.1,0.239,0.239,30);

	this.instance_17 = new lib.more_games_2_img();
	this.instance_17.setTransform(107,0,0.529,0.529,15);

	this.instance_18 = new lib.more_games_3_img();
	this.instance_18.setTransform(44.2,4.7,0.316,0.316);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,150.7,122.4);
p.frameBounds = [rect];


(lib.more_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_12_mc();
	this.instance.setTransform(-4.8,-46.8,0.322,0.322,0,0,0,25,25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(32));

	// animation
	this.instance_1 = new lib.more_games_12_mc();
	this.instance_1.setTransform(-4.8,25.2,0.322,0.322,0,0,0,25,25);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(36).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(37));

	// animation
	this.instance_2 = new lib.more_games_12_mc();
	this.instance_2.setTransform(-45.1,-28.6,0.418,0.418,0,0,0,25,25);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(41));

	// animation
	this.instance_3 = new lib.more_games_12_mc();
	this.instance_3.setTransform(17.9,11.3,0.418,0.418,0,0,0,25,25);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(48));

	// animation
	this.instance_4 = new lib.more_games_8_mc();
	this.instance_4.setTransform(38.3,-2.7,1,1,-105,0,0,24.9,33.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(19).to({_off:false},0).to({rotation:0,x:62.7,y:23.2},11,cjs.Ease.get(1)).wait(54).to({scaleX:0.69,scaleY:0.69,rotation:-105,x:34.8,y:7.2},12,cjs.Ease.get(-1)).to({_off:true},2).wait(8));

	// animation
	this.instance_5 = new lib.more_games_5_mc();
	this.instance_5.setTransform(0.2,-6.5,1.074,0.924,0,0,0,67.1,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({regX:67.2,scaleX:0.96,scaleY:0.83,y:-5},4,cjs.Ease.get(-1)).to({scaleX:1,scaleY:0.57,y:-25.8},2).to({regX:67.1,scaleX:1.07,scaleY:0.07,y:-58.5},4).to({_off:true},1).wait(72).to({_off:false},0).to({scaleY:0.92,y:-6.5},7).to({y:-4.5},2).to({y:-6.5},2).wait(3));

	// animation
	this.instance_6 = new lib.more_games_3_mc();
	this.instance_6.setTransform(0.3,21.9,1.074,1.074,0,0,0,67.2,47.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2,y:20.3},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3,y:21.9},4,cjs.Ease.get(1)).wait(82).to({y:23.9},2).to({y:21.9},2).wait(3));

	// animation
	this.instance_7 = new lib.more_games_4_mc();
	this.instance_7.setTransform(3,2.2,0.815,0.685,0,0,0,75.3,61.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(13).to({_off:false},0).to({scaleX:1,scaleY:0.84,x:3.5,y:-3.3},6).to({scaleY:1.09,y:-18.8},6,cjs.Ease.get(1)).to({scaleY:1,y:-13.3},2).wait(58).to({scaleY:0.88,y:-5.7},6).to({regX:75.4,scaleX:0.91,scaleY:0.79,y:1.4},7).to({_off:true},1).wait(7));

	// animation
	this.instance_8 = new lib.more_games_2_mc();
	this.instance_8.setTransform(0.3,6.9,1.074,1.074,0,0,0,67.2,61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3},4,cjs.Ease.get(1)).wait(82).to({y:8.9},2).to({y:6.9},2).wait(3));

	// animation
	this.instance_9 = new lib.more_games_6_mc();
	this.instance_9.setTransform(0.2,-61.5,1.074,0.039,0,180,0,67.1,57.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(20).to({_off:false},0).to({regY:57.1,scaleY:0.29,y:-72.8},5).wait(60).to({regY:57.5,scaleY:0.04,y:-61.5},6,cjs.Ease.get(-1)).to({_off:true},1).wait(14));

	// graph
	this.instance_10 = new lib.more_games_10_mc();
	this.instance_10.setTransform(2.2,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(106));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.3,-59.4,145,139.6);
p.frameBounds = [rect, rect=new cjs.Rectangle(-72.2,-59.3,144.9,139.5), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-71.8,-58.9,144,139.1), new cjs.Rectangle(-70.3,-57.6,142.4,137.8), new cjs.Rectangle(-68,-55.4,140.1,135.6), new cjs.Rectangle(-67.6,-52.3,139.7,132.6), new cjs.Rectangle(-68,-55.5,140.1,135.7), new cjs.Rectangle(-70.4,-58.6,142.5,138.9), new cjs.Rectangle(-71.8,-59.5,144,139.7), new cjs.Rectangle(-72.3,-60.3,146.5,140.6), new cjs.Rectangle(-72.2,-61.3,148.7,141.6), new cjs.Rectangle(-72.2,-62.2,151.1,142.5), new cjs.Rectangle(-72.2,-64.6,151.1,144.8), new cjs.Rectangle(-72.2,-71.8,158.9,152), new cjs.Rectangle(-72.2,-77.7,164.1,158), new cjs.Rectangle(-72.2,-83.3,166.4,163.6), new cjs.Rectangle(-72.2,-89.6,166.5,169.9), new cjs.Rectangle(-72.2,-96,165.6,176.2), new cjs.Rectangle(-72.2,-95.9,164.1,176.2), new cjs.Rectangle(-72.2,-95.9,162.5,176.2), new cjs.Rectangle(-72.2,-95.9,161.1,176.2), new cjs.Rectangle(-72.2,-95.9,160.2,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-96,160.1,176.2), new cjs.Rectangle(-72.2,-95.1,160.6,175.4), new cjs.Rectangle(-72.2,-92.5,161.4,172.7), new cjs.Rectangle(-72.2,-88.1,162.1,168.3), new cjs.Rectangle(-72.2,-82,162.5,162.3), new cjs.Rectangle(-72.2,-74.2,162.4,154.4), new cjs.Rectangle(-72.2,-64.6,161.3,144.8), new cjs.Rectangle(-72.2,-62.2,158.6,142.5), new cjs.Rectangle(-72.2,-61.8,153.8,142), new cjs.Rectangle(-72.2,-61.4,148,141.6), new cjs.Rectangle(-72.2,-61,147.1,141.2), new cjs.Rectangle(-72.2,-60.6,146,140.8), new cjs.Rectangle(-72.2,-60.2,145,140.4), new cjs.Rectangle(-72.2,-59.8,144.9,140), new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.5), new cjs.Rectangle(-72.3,-57.4,145,137.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.6), rect=new cjs.Rectangle(-72.3,-59.4,145,139.6), rect, rect];


(lib.logo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.snow_logo_mc();
	this.instance.setTransform(0,-29);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(90));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ak2F3QgagPgdgZIABAAQh0hjg1hFIgFgIIgCgBIgKgOIgBgCQgpAyhWBFQgWASgTALQgNAHgNgFQgWgGgZgLQhmgyg0gnQg7gvgmg1QgWgfgNggQgPgggEgiQgLhiA/g0QAnghA2gGQAdgEAaAEQAbgJAfgDQAjgEAjADQAWACAVAFQAjgZA0gGIAAAAIACAAIAKgBIACAAIADAAQAeg8A+gcQA/geBHAKQBSANAyAuQAkAgAZA2QAmgsAsgVIAAAAQA+gfBPANQBIAKAzAvQAPAOAMAPQAwAJAdAbQAXAVAQAiQAYgcAdgOQAegOAlABIgDgHIgCgNIAAgBIAAgBIgBgDIAAgBQgGg2AigcQAWgSAdgEQAhgDAZANQASAJAPASQAKgWAQgMIgBAAQAWgTAhgDQAdgEAZANQApATAGA2IAAADIABAOIAAAFIAHgIIA/gsIADgBIACgBIAIgDQA4gXA6ANQAxAJAjAkQAYAYARAlIAFAKIAAADQAKAZAGAcIAAABIACAPIAAAAQAEAlgEAqIgBALQgJBIgiBNQgeBDhLBnQgSAagTASQgLALgPgBQgaAAgfgGIAAAAQh+gXhDgcQhOghg5gvQgigdgZggIgaAVIgBAAIAEAIQABAFgKADQgIACgLgBQgqAZhDAeQgXAKgSAFQgMADgKgGQgRgKgTgQQgogjgcgcQgFAGgFACQgRAGgQAEQgiAhgoAfIgBAAIgBABQhGAyiJA9QgiAPgeAIIgLACQgMAAgLgHg");

	// animation
	this.instance_1 = new lib.beam_light_0_mc();
	this.instance_1.setTransform(-220,0,1,1,30);

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({regX:-0.1,regY:0.1,scaleX:0.53,scaleY:0.53,x:-200.1},0).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:29.9,x:0},15).to({regX:0.1,regY:-0.1,scaleX:0.53,scaleY:0.53,rotation:30,x:200.1},15).wait(1));

	// graph
	this.instance_2 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-145,-74,290,114);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.instruction_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.instruction_1_mc_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.full_screen_1_mc();

	this.instance_1 = new lib.full_screen_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.free_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.free_games_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({y:-5},5).to({y:0},5).to({y:-5},5).to({y:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120)];


(lib.free_games_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.free_games_3_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// icon
	this.instance_1 = new lib.free_games_1_mc();
	this.instance_1.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.17,scaleY:1.17,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-70,-70,140,140)];


(lib.credits_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.credits_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_play_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:0.83,scaleY:0.83,x:-5},10).to({x:5},10).to({scaleX:1,scaleY:1,x:0},10).wait(21));

	// bg
	this.instance_1 = new lib.banner_play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_2_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUUMAAAgomIcHAAMAAAAomg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_1_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUTMAAAgolIcHAAMAAAAolg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.again_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.again_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.redirect_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(585,115);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// banner
	this.banner_mc = new lib.redirect_2_mc();
	this.banner_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.banner_mc).wait(1));

	// bg
	this.instance = new lib.redirect_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_6_mc();
	this.indicator_mc.setTransform(-130,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-35,300,70);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.instruction_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.instruction_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.subject_28_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik50();
	this.instance.setTransform(-203.3,28);

	this.instance_1 = new lib.anim_pryanik51();
	this.instance_1.setTransform(-203.3,28);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-189.5,-179.3,379.2,358.8);
p.frameBounds = [rect, rect];


(lib.subject_27_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik48();
	this.instance.setTransform(-221.8,-64.8);

	this.instance_1 = new lib.anim_pryanik49();
	this.instance_1.setTransform(-221.8,-64.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-208,-272.1,416.2,544.3);
p.frameBounds = [rect, rect];


(lib.subject_25_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom47();
	this.instance.setTransform(-84.4,29.2);

	this.instance_1 = new lib.anim_gnom48();
	this.instance_1.setTransform(-84.4,29.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-318,-167.5,636.1,335);
p.frameBounds = [rect, rect];


(lib.subject_25_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik45();
	this.instance.setTransform(-221.8,-69.3);

	this.instance_1 = new lib.anim_pryanik46();
	this.instance_1.setTransform(-221.8,-69.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-208,-276.6,416.2,553.3);
p.frameBounds = [rect, rect];


(lib.subject_24_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom45();
	this.instance.setTransform(-15.9,-10.6);

	this.instance_1 = new lib.anim_gnom46();
	this.instance_1.setTransform(-15.9,-10.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-249.5,-150.7,499.1,301.4);
p.frameBounds = [rect, new cjs.Rectangle(-249.5,-150.7,847.1,301.4)];


(lib.subject_24_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik43();
	this.instance.setTransform(-221.8,-69.3);

	this.instance_1 = new lib.anim_pryanik44();
	this.instance_1.setTransform(-221.8,-69.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-208,-276.6,416.2,553.3);
p.frameBounds = [rect, rect];


(lib.subject_23_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom43();
	this.instance.setTransform(-126.4,12.6);

	this.instance_1 = new lib.anim_gnom44();
	this.instance_1.setTransform(-126.4,12.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-360,-173.9,720.1,347.9);
p.frameBounds = [rect, rect];


(lib.subject_22_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom41();
	this.instance.setTransform(-126.4,13.7);

	this.instance_1 = new lib.anim_gnom42();
	this.instance_1.setTransform(-126.4,13.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-360,-175,720.1,350);
p.frameBounds = [rect, rect];


(lib.subject_22_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik40();
	this.instance.setTransform(-147.1,-69.3);

	this.instance_1 = new lib.anim_pryanik41();
	this.instance_1.setTransform(-147.1,-69.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-282.8,-276.6,565.6,553.3);
p.frameBounds = [rect, rect];


(lib.subject_22_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik40();
	this.instance.setTransform(-150.6,18.2);

	this.instance_1 = new lib.anim_svetilnik41();
	this.instance_1.setTransform(-150.6,18.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-276.7,-162.6,553.5,325.2);
p.frameBounds = [rect, new cjs.Rectangle(-276.7,-441.7,739.3,604.4)];


(lib.subject_21_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom39();
	this.instance.setTransform(-146.4,13.7);

	this.instance_1 = new lib.anim_gnom40();
	this.instance_1.setTransform(-146.4,13.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-380.1,-175,760.2,350);
p.frameBounds = [rect, rect];


(lib.subject_21_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik38();
	this.instance.setTransform(-157.5,37.6);

	this.instance_1 = new lib.anim_pryanik39();
	this.instance_1.setTransform(-157.5,37.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-276.6,-167.3,553.3,334.7);
p.frameBounds = [rect, rect];


(lib.subject_21_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik38();
	this.instance.setTransform(-166,-13.8);

	this.instance_1 = new lib.anim_svetilnik39();
	this.instance_1.setTransform(-166,-13.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-292.1,-194.5,584.3,389.2);
p.frameBounds = [rect, new cjs.Rectangle(-292.1,-194.5,575.3,391.9)];


(lib.subject_20_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik36();
	this.instance.setTransform(-221.8,39.6);

	this.instance_1 = new lib.anim_svetilnik37();
	this.instance_1.setTransform(-221.8,39.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-347.9,-185.7,695.8,371.4);
p.frameBounds = [rect, new cjs.Rectangle(-347.9,-166.3,672.8,352)];


(lib.subject_19_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom36();
	this.instance.setTransform(-177.2,-71.8);

	this.instance_1 = new lib.anim_gnom37();
	this.instance_1.setTransform(-177.2,-71.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-349.2,-260.5,698.6,521.1);
p.frameBounds = [rect, new cjs.Rectangle(-352.4,-260.5,701.8,517)];


(lib.subject_19_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik33();
	this.instance.setTransform(-184.9,34);

	this.instance_1 = new lib.anim_pryanik34();
	this.instance_1.setTransform(-184.9,34);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-226,-198.1,452.1,396.4);
p.frameBounds = [rect, rect];


(lib.subject_19_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik34();
	this.instance.setTransform(-192.9,-79.8);

	this.instance_1 = new lib.anim_svetilnik35();
	this.instance_1.setTransform(-192.9,-79.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-319,-260.5,638,521.1);
p.frameBounds = [rect, rect];


(lib.subject_18_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom34();
	this.instance.setTransform(-177.2,-58.4);

	this.instance_1 = new lib.anim_gnom35();
	this.instance_1.setTransform(-177.2,-58.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-349.2,-273.9,698.6,547.9);
p.frameBounds = [rect, rect];


(lib.subject_18_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik32_0();
	this.instance.setTransform(-157.5,37.6);

	this.instance_1 = new lib.anim_pryanik32();
	this.instance_1.setTransform(-157.5,37.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-198.6,-194.5,452.1,396.4);
p.frameBounds = [rect, rect];


(lib.subject_18_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik32();
	this.instance.setTransform(-192.9,-89.2);

	this.instance_1 = new lib.anim_svetilnik33();
	this.instance_1.setTransform(-192.9,-89.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-319,-270,638,540.1);
p.frameBounds = [rect, new cjs.Rectangle(-319,-270,638,531.6)];


(lib.subject_17_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom32();
	this.instance.setTransform(-99.7,-38.9);

	this.instance_1 = new lib.anim_gnom33();
	this.instance_1.setTransform(-99.7,-38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-292.7,-293.4,585.6,586.9);
p.frameBounds = [rect, rect];


(lib.subject_17_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik30();
	this.instance.setTransform(-192.9,-89.2);

	this.instance_1 = new lib.anim_svetilnik31();
	this.instance_1.setTransform(-192.9,-89.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-319,-270,638,540.1);
p.frameBounds = [rect, rect];


(lib.subject_16_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom30();
	this.instance.setTransform(-190.7,-38.9);

	this.instance_1 = new lib.anim_gnom31();
	this.instance_1.setTransform(-190.7,-38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-383.7,-293.4,767.5,586.9);
p.frameBounds = [rect, rect];


(lib.subject_16_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik29();
	this.instance.setTransform(-39.8,-60.8);

	this.instance_1 = new lib.anim_pryanik30();
	this.instance_1.setTransform(-39.8,-60.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-242.4,-263.3,484.9,526.8);
p.frameBounds = [rect, rect];


(lib.subject_16_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik28();
	this.instance.setTransform(-192.9,-89.2);

	this.instance_1 = new lib.anim_svetilnik29();
	this.instance_1.setTransform(-192.9,-89.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-319,-270,638,540.1);
p.frameBounds = [rect, new cjs.Rectangle(-319,-270,638,548.1)];


(lib.subject_15_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom28();
	this.instance.setTransform(-157.3,-38.9);

	this.instance_1 = new lib.anim_gnom29();
	this.instance_1.setTransform(-157.3,-38.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-350.3,-293.4,700.7,586.9);
p.frameBounds = [rect, new cjs.Rectangle(-350.3,-293.4,715,586.9)];


(lib.subject_15_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik27();
	this.instance.setTransform(-65.9,-45.8);

	this.instance_1 = new lib.anim_pryanik28();
	this.instance_1.setTransform(-65.9,-45.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-268.5,-278.3,537.1,556.8);
p.frameBounds = [rect, rect];


(lib.subject_15_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik26();
	this.instance.setTransform(-189.8,-89.2);

	this.instance_1 = new lib.anim_svetilnik27();
	this.instance_1.setTransform(-189.8,-89.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-315.9,-270,631.8,540.1);
p.frameBounds = [rect, rect];


(lib.subject_14_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom26();
	this.instance.setTransform(-131.1,-51.6);

	this.instance_1 = new lib.anim_gnom27();
	this.instance_1.setTransform(-131.1,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-324.1,-306.1,648.3,612.2);
p.frameBounds = [rect, rect];


(lib.subject_14_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik25();
	this.instance.setTransform(-171.3,-45.8);

	this.instance_1 = new lib.anim_pryanik26();
	this.instance_1.setTransform(-171.3,-45.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-278.3,747.9,556.8);
p.frameBounds = [rect, rect];


(lib.subject_13_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom24();
	this.instance.setTransform(-173.3,-51.6);

	this.instance_1 = new lib.anim_gnom25();
	this.instance_1.setTransform(-173.3,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-366.3,-306.1,732.7,612.2);
p.frameBounds = [rect, rect];


(lib.subject_13_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik23();
	this.instance.setTransform(-171.3,-45.8);

	this.instance_1 = new lib.anim_pryanik24();
	this.instance_1.setTransform(-171.3,-45.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-278.3,747.9,556.8);
p.frameBounds = [rect, rect];


(lib.subject_13_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik23();
	this.instance.setTransform(-173.8,-89.2);

	this.instance_1 = new lib.anim_svetilnik24();
	this.instance_1.setTransform(-173.8,-89.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-331.8,-270,663.8,540.1);
p.frameBounds = [rect, new cjs.Rectangle(-335.3,-270,667.2,540.1)];


(lib.subject_12_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom22();
	this.instance.setTransform(-173.3,-51.6);

	this.instance_1 = new lib.anim_gnom23();
	this.instance_1.setTransform(-173.3,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-366.3,-306.1,732.7,612.2);
p.frameBounds = [rect, rect];


(lib.subject_12_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik21();
	this.instance.setTransform(-171.3,-45.8);

	this.instance_1 = new lib.anim_pryanik22();
	this.instance_1.setTransform(-171.3,-45.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-278.3,747.9,556.8);
p.frameBounds = [rect, rect];


(lib.subject_12_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik21();
	this.instance.setTransform(-173.8,-89.2);

	this.instance_1 = new lib.anim_svetilnik22();
	this.instance_1.setTransform(-173.8,-89.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-331.8,-270,663.8,540.1);
p.frameBounds = [rect, rect];


(lib.subject_11_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom20();
	this.instance.setTransform(-131.1,-51.6);

	this.instance_1 = new lib.anim_gnom21();
	this.instance_1.setTransform(-131.1,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-324.1,-306.1,648.3,612.2);
p.frameBounds = [rect, rect];


(lib.subject_10_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom18();
	this.instance.setTransform(-39.4,-51.6);

	this.instance_1 = new lib.anim_gnom19();
	this.instance_1.setTransform(-39.4,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-232.4,-306.1,465,612.2);
p.frameBounds = [rect, new cjs.Rectangle(-232.4,-306.1,1027.3,612.2)];


(lib.subject_10_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik18();
	this.instance.setTransform(-171.3,-68.2);

	this.instance_1 = new lib.anim_pryanik19();
	this.instance_1.setTransform(-171.3,-68.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-256,747.9,512.1);
p.frameBounds = [rect, rect];


(lib.subject_10_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik18();
	this.instance.setTransform(-173.8,-89.2);

	this.instance_1 = new lib.anim_svetilnik19();
	this.instance_1.setTransform(-173.8,-89.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-331.8,-270,663.8,540.1);
p.frameBounds = [rect, new cjs.Rectangle(-335.3,-270,667.2,540.1)];


(lib.subject_9_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom16();
	this.instance.setTransform(-148.9,-51.6);

	this.instance_1 = new lib.anim_gnom17();
	this.instance_1.setTransform(-148.9,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-341.9,-306.1,683.8,612.2);
p.frameBounds = [rect, rect];


(lib.subject_9_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik16();
	this.instance.setTransform(-171.3,-45.7);

	this.instance_1 = new lib.anim_pryanik17();
	this.instance_1.setTransform(-171.3,-45.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-278.5,747.9,557.1);
p.frameBounds = [rect, rect];


(lib.subject_8_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik15();
	this.instance.setTransform(-167.9,-81.8);

	this.instance_1 = new lib.anim_svetilnik16();
	this.instance_1.setTransform(-167.9,-81.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-325.4,-262.5,650.8,525.2);
p.frameBounds = [rect, rect];


(lib.subject_7_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom13();
	this.instance.setTransform(-148.9,-51.6);

	this.instance_1 = new lib.anim_gnom14();
	this.instance_1.setTransform(-148.9,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-341.9,-306.1,683.8,612.2);
p.frameBounds = [rect, rect];


(lib.subject_7_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik13();
	this.instance.setTransform(-171.3,-54.9);

	this.instance_1 = new lib.anim_pryanik14();
	this.instance_1.setTransform(-171.3,-54.9);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-269.3,747.9,538.7);
p.frameBounds = [rect, rect];


(lib.subject_7_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik13();
	this.instance.setTransform(-167.9,-84.3);

	this.instance_1 = new lib.anim_svetilnik14();
	this.instance_1.setTransform(-167.9,-84.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-325.4,-265,650.8,530.2);
p.frameBounds = [rect, new cjs.Rectangle(-325.4,-265,650.8,525.2)];


(lib.subject_6_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom11();
	this.instance.setTransform(-148.9,-51.6);

	this.instance_1 = new lib.anim_gnom12();
	this.instance_1.setTransform(-148.9,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-341.9,-306.1,683.8,612.2);
p.frameBounds = [rect, rect];


(lib.subject_6_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik11();
	this.instance.setTransform(-171.3,-67.5);

	this.instance_1 = new lib.anim_pryanik12();
	this.instance_1.setTransform(-171.3,-67.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-281.9,747.9,563.8);
p.frameBounds = [rect, new cjs.Rectangle(-373.9,-281.9,747.9,556.3)];


(lib.subject_6_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik11();
	this.instance.setTransform(-167.9,-84.3);

	this.instance_1 = new lib.anim_svetilnik12();
	this.instance_1.setTransform(-167.9,-84.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-325.4,-265,650.8,530.2);
p.frameBounds = [rect, rect];


(lib.subject_5_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom9();
	this.instance.setTransform(-148.9,-51.6);

	this.instance_1 = new lib.anim_gnom10();
	this.instance_1.setTransform(-148.9,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-341.9,-306.1,683.8,612.2);
p.frameBounds = [rect, rect];


(lib.subject_5_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik9();
	this.instance.setTransform(-171.3,-50.4);

	this.instance_1 = new lib.anim_pryanik10();
	this.instance_1.setTransform(-171.3,-50.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-298.9,747.9,598);
p.frameBounds = [rect, rect];


(lib.subject_5_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik9();
	this.instance.setTransform(-167.9,-84.3);

	this.instance_1 = new lib.anim_svetilnik10();
	this.instance_1.setTransform(-167.9,-84.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-325.4,-265,650.8,530.2);
p.frameBounds = [rect, rect];


(lib.subject_4_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom7();
	this.instance.setTransform(-148.9,-51.6);

	this.instance_1 = new lib.anim_gnom8();
	this.instance_1.setTransform(-148.9,-51.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-341.9,-306.1,683.8,612.2);
p.frameBounds = [rect, rect];


(lib.subject_4_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik7();
	this.instance.setTransform(-171.3,-69.7);

	this.instance_1 = new lib.anim_pryanik8();
	this.instance_1.setTransform(-171.3,-69.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-284.1,747.9,568.3);
p.frameBounds = [rect, rect];


(lib.subject_4_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik7();
	this.instance.setTransform(-167.9,-86);

	this.instance_1 = new lib.anim_svetilnik8();
	this.instance_1.setTransform(-167.9,-86);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-325.4,-263.3,650.8,526.7);
p.frameBounds = [rect, new cjs.Rectangle(-325.4,-263.3,650.8,521.7)];


(lib.subject_3_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom5();
	this.instance.setTransform(-159.4,-48.1);

	this.instance_1 = new lib.anim_gnom6();
	this.instance_1.setTransform(-159.4,-48.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-331.4,-309.6,662.8,619.2);
p.frameBounds = [rect, rect];


(lib.subject_3_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik5();
	this.instance.setTransform(-171.3,-69.7);

	this.instance_1 = new lib.anim_pryanik6();
	this.instance_1.setTransform(-171.3,-69.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-284.1,747.9,568.3);
p.frameBounds = [rect, rect];


(lib.subject_3_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik5();
	this.instance.setTransform(-167.9,-86);

	this.instance_1 = new lib.anim_svetilnik6();
	this.instance_1.setTransform(-167.9,-86);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-325.4,-263.3,650.8,526.7);
p.frameBounds = [rect, rect];


(lib.subject_2_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom3();
	this.instance.setTransform(-159.4,-55);

	this.instance_1 = new lib.anim_gnom4();
	this.instance_1.setTransform(-159.4,-55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-331.4,-277.4,662.8,554.8);
p.frameBounds = [rect, new cjs.Rectangle(-331.4,-278.7,662.8,556.1)];


(lib.subject_2_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik3();
	this.instance.setTransform(-171.3,-69.7);

	this.instance_1 = new lib.anim_pryanik4();
	this.instance_1.setTransform(-171.3,-69.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-284.1,747.9,568.3);
p.frameBounds = [rect, rect];


(lib.subject_2_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik3();
	this.instance.setTransform(-167.9,-83.5);

	this.instance_1 = new lib.anim_svetilnik4();
	this.instance_1.setTransform(-167.9,-83.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-325.4,-260.8,650.8,521.7);
p.frameBounds = [rect, rect];


(lib.subject_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_gnom1();
	this.instance.setTransform(-159.4,-67.2);

	this.instance_1 = new lib.anim_gnom2();
	this.instance_1.setTransform(-159.4,-67.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-331.4,-289.6,662.8,579.3);
p.frameBounds = [rect, rect];


(lib.subject_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_pryanik1();
	this.instance.setTransform(-171.3,-69.7);

	this.instance_1 = new lib.anim_pryanik2();
	this.instance_1.setTransform(-171.3,-69.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-373.9,-284.1,747.9,568.3);
p.frameBounds = [rect, rect];


(lib.subject_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.anim_svetilnik1();
	this.instance.setTransform(-167.9,-86);

	this.instance_1 = new lib.anim_svetilnik2();
	this.instance_1.setTransform(-167.9,-86);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-325.4,-263.3,650.8,526.7);
p.frameBounds = [rect, new cjs.Rectangle(-325.4,-263.3,650.8,521.7)];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(133.3,0,0.889,0.889,0,0,180,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.prev_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(0,0,0.778,0.777,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-197.4,373.2,394.9);
p.frameBounds = [rect];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(-133.3,0,0.889,0.889,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346.5,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.next_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(0,0,0.778,0.777);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-303.2,-197.4,373.2,394.9);
p.frameBounds = [rect];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.frame_location_2_mc();
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// graph
	this.instance_1 = new lib.location_0_img();
	this.instance_1.setTransform(-80,-95);

	this.instance_2 = new lib.location_1_3_img();
	this.instance_2.setTransform(-80,-95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDPnIAA/NIcHAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-100,180,200);
p.frameBounds = [rect, rect, rect];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.frame_location_2_mc();
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// graph
	this.instance_1 = new lib.location_0_img();
	this.instance_1.setTransform(-80,-95);

	this.instance_2 = new lib.location_1_2_img();
	this.instance_2.setTransform(-80,-95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDPnIAA/NIcHAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-100,180,200);
p.frameBounds = [rect, rect, rect];


(lib.indicator_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuqCLQg2ABgngmQglgmgBg2QABg0AlgnQAnglA2gBIdqAAQA1ABAmAlQAnAngBA0QABA2gnAmQgmAmg1gBg");
	mask.setTransform(109,14);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(110.1,-19.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,2,216,26);
p.frameBounds = [rect];


(lib.hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_hint_filter_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc();
	this.next_mc.setTransform(210,10);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-210,10);

	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-500);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_1},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(0,250.1,0.683,0.683,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-550,560,834.2);
p.frameBounds = [rect];


(lib.cookie_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// star
	this.star = new lib.star_all();
	this.star.setTransform(-7,-198.8);

	this.timeline.addTween(cjs.Tween.get(this.star).wait(1));

	// topping
	this.topping = new lib.cookie_decor_all();

	this.timeline.addTween(cjs.Tween.get(this.topping).wait(1));

	// ornament
	this.ornament = new lib.cookie_uzor_all();

	this.timeline.addTween(cjs.Tween.get(this.ornament).wait(1));

	// glaze
	this.glaze = new lib.cookie_glazur_all();

	this.timeline.addTween(cjs.Tween.get(this.glaze).wait(1));

	// body
	this.instance = new lib.cookie_base_img();
	this.instance.setTransform(-162.5,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-162.5,-228.8,325,428.8);
p.frameBounds = [rect];


(lib.closet_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.accessory_0 = new lib.accessory_0_mc();
	this.accessory_0.setTransform(213,-130);
	this.accessory_0._off = true;

	this.timeline.addTween(cjs.Tween.get(this.accessory_0).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// options
	this.cap_9 = new lib.cap_9_3_mc();
	this.cap_9.setTransform(120,143);

	this.cap_8 = new lib.cap_8_3_mc();
	this.cap_8.setTransform(0,143);

	this.cap_7 = new lib.cap_7_3_mc();
	this.cap_7.setTransform(-120,143);

	this.cap_6 = new lib.cap_6_3_mc();
	this.cap_6.setTransform(100,8);

	this.cap_5 = new lib.cap_5_3_mc();
	this.cap_5.setTransform(0,8);

	this.cap_4 = new lib.cap_4_3_mc();
	this.cap_4.setTransform(-100,8);

	this.cap_3 = new lib.cap_3_3_mc();
	this.cap_3.setTransform(120,-136);

	this.cap_2 = new lib.cap_2_3_mc();
	this.cap_2.setTransform(0,-136);

	this.cap_1 = new lib.cap_1_3_mc();
	this.cap_1.setTransform(-120,-136);

	this.accessory_9 = new lib.accessory_9_mc();
	this.accessory_9.setTransform(110,160);

	this.accessory_8 = new lib.accessory_8_mc();
	this.accessory_8.setTransform(-110,167);

	this.accessory_7 = new lib.accessory_7_mc();
	this.accessory_7.setTransform(0,169);

	this.accessory_6 = new lib.accessory_6_mc();
	this.accessory_6.setTransform(100,26);

	this.accessory_5 = new lib.accessory_5_mc();
	this.accessory_5.setTransform(0,14);

	this.accessory_4 = new lib.accessory_4_mc();
	this.accessory_4.setTransform(-100,40);

	this.accessory_3 = new lib.accessory_3_mc();
	this.accessory_3.setTransform(110,-130);

	this.accessory_2 = new lib.accessory_2_mc();
	this.accessory_2.setTransform(0,-111);

	this.accessory_1 = new lib.accessory_1_mc();
	this.accessory_1.setTransform(-110,-133);

	this.beard_3 = new lib.beard_3_mc();
	this.beard_3.setTransform(110,90);

	this.beard_2 = new lib.beard_2_mc();
	this.beard_2.setTransform(-110,90);

	this.beard_1 = new lib.beard_1_mc();
	this.beard_1.setTransform(0,-45);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.cap_1},{t:this.cap_2},{t:this.cap_3},{t:this.cap_4},{t:this.cap_5},{t:this.cap_6},{t:this.cap_7},{t:this.cap_8},{t:this.cap_9}]}).to({state:[{t:this.accessory_1},{t:this.accessory_2},{t:this.accessory_3},{t:this.accessory_4},{t:this.accessory_5},{t:this.accessory_6},{t:this.accessory_7},{t:this.accessory_8},{t:this.accessory_9}]},1).to({state:[{t:this.beard_1},{t:this.beard_2},{t:this.beard_3}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-196,330,399);
p.frameBounds = [rect, new cjs.Rectangle(-160,-193,393,405), new cjs.Rectangle(-177.9,-188.2,357.8,396)];


(lib.closet_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.cap_0 = new lib.cap_0_mc();
	this.cap_0.setTransform(213,10);

	this.bottomJar_1 = new lib.bottom_jar_0_mc();
	this.bottomJar_1.setTransform(213,-130);

	this.bow_0 = new lib.bow_0_mc();
	this.bow_0.setTransform(213,10);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.bottomJar_1},{t:this.cap_0}]}).to({state:[{t:this.bow_0}]},1).wait(1));

	// options
	this.bottomJar_4 = new lib.bottom_jar_4_mc();
	this.bottomJar_4.setTransform(110,-135);

	this.bottomJar_3 = new lib.bottom_jar_3_mc();
	this.bottomJar_3.setTransform(0,-135);

	this.bottomJar_2 = new lib.bottom_jar_2_mc();
	this.bottomJar_2.setTransform(-110,-135);

	this.cap_5 = new lib.cap_5_mc();
	this.cap_5.setTransform(0,143);

	this.cap_4 = new lib.cap_4_mc();
	this.cap_4.setTransform(144,8);

	this.cap_3 = new lib.cap_3_mc();
	this.cap_3.setTransform(48,8);

	this.cap_2 = new lib.cap_2_mc();
	this.cap_2.setTransform(-48,8);

	this.cap_1 = new lib.cap_1_mc();
	this.cap_1.setTransform(-144,8);

	this.bow_7 = new lib.bow_7_mc();
	this.bow_7.setTransform(-100,-135);

	this.bow_6 = new lib.bow_6_mc();
	this.bow_6.setTransform(120,8);

	this.bow_5 = new lib.bow_5_mc();
	this.bow_5.setTransform(0,8);

	this.bow_4 = new lib.bow_4_mc();
	this.bow_4.setTransform(-120,8);

	this.bow_3 = new lib.bow_3_mc();
	this.bow_3.setTransform(100,-135);

	this.bow_2 = new lib.bow_2_mc();
	this.bow_2.setTransform(0,-135);

	this.bow_1 = new lib.bow_1_mc();
	this.bow_1.setTransform(0,143);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.cap_1},{t:this.cap_2},{t:this.cap_3},{t:this.cap_4},{t:this.cap_5},{t:this.bottomJar_2},{t:this.bottomJar_3},{t:this.bottomJar_4}]}).to({state:[{t:this.bow_1},{t:this.bow_2},{t:this.bow_3},{t:this.bow_4},{t:this.bow_5},{t:this.bow_6},{t:this.bow_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-189,-200,422,408);
p.frameBounds = [rect, new cjs.Rectangle(-165,-200,398,408)];


(lib.bodyDressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_3
	this.hero_3 = new lib.closet_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-165,-196,330,399);
p.frameBounds = [rect];


(lib.bodyDressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-189,-200,422,408);
p.frameBounds = [rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pointer_img();
	this.instance.setTransform(-112,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.animation_for_pointer_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect];


(lib.banka_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// bow
	this.bow = new lib.banka_uzor_all();
	this.bow.setTransform(1.5,9.6);

	this.timeline.addTween(cjs.Tween.get(this.bow).wait(1));

	// bottomJar
	this.bottomJar = new lib.banka_decor_all();
	this.bottomJar.setTransform(1.5,9.6);

	this.timeline.addTween(cjs.Tween.get(this.bottomJar).wait(1));

	// cap
	this.cap = new lib.krishka_all();
	this.cap.setTransform(1.5,9.6);

	this.timeline.addTween(cjs.Tween.get(this.cap).wait(1));

	// bank
	this.instance = new lib.b4();
	this.instance.setTransform(1.6,9.5,1.483,1.483,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// candle
	this.instance_1 = new lib.banka_candle();
	this.instance_1.setTransform(-0.7,9.6,1.087,1.087);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-144.7,-207.8,289.5,434.8);
p.frameBounds = [rect];


(lib.banka_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.banka_uzor1_img();
	this.instance.setTransform(-141.6,-206.5,1.081,1.081);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 4
	this.instance_1 = new lib.banka_decor3_img();
	this.instance_1.setTransform(-141.6,-206.5,1.081,1.081);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// Слой 6
	this.instance_2 = new lib.krishka1_img();
	this.instance_2.setTransform(-141.6,-206.5,1.081,1.081);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// Слой 5
	this.instance_3 = new lib.b4();
	this.instance_3.setTransform(1.6,9.5,1.483,1.483,0,0,0,0,-0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// Слой 1
	this.instance_4 = new lib.banka_candle();
	this.instance_4.setTransform(-0.7,9.6,1.087,1.087);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-144.7,-207.8,289.5,434.8);
p.frameBounds = [rect];


(lib.animation_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_149 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(149).call(this.frame_149).wait(1));

	// animation
	this.instance = new lib.hint_filter_mc();
	this.instance.setTransform(0.5,0.5,1,1,0,0,0,0.5,0.5);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({alpha:1},10).wait(70).to({alpha:0.012},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1200,0,3200,600);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_2_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.instance = new lib.copyright_1_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// button_0
	this.button_0_mc = new lib.radio_button_1_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.button_0_mc).wait(1));

	// button_1
	this.button_1_mc = new lib.radio_button_1_1_mc();
	this.button_1_mc.setTransform(0,40);

	this.timeline.addTween(cjs.Tween.get(this.button_1_mc).wait(1));

	// button_2
	this.button_2_mc = new lib.radio_button_1_2_mc();
	this.button_2_mc.setTransform(0,80);

	this.timeline.addTween(cjs.Tween.get(this.button_2_mc).wait(1));

	// button_3
	this.button_3_mc = new lib.radio_button_1_3_mc();
	this.button_3_mc.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get(this.button_3_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.radio_button_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = true;
		this.mouseChildren = true;
		/*
		
		*/
		var container_mc = this.body_mc;
		container_mc.gotoAndStop(0);
		container_mc.mouseEnabled = true;
		container_mc.mouseChildren = true;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _totalButtons_num = Number(container_mc.numChildren);
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			_updateValueFunc(value_num);
		}
		/*
		
		*/
		this.getValueFunc = function()
		{
			return _getValueFunc();
		}
		/*
		
		*/
		function _updateButtonsFunc()
		{
			/*
			
			*/
			var button_mc;
			var i = 0;
			/*
			
			*/
			while(i < _totalButtons_num)
			{
				/*
				
				*/
				if(container_mc["button_" + i + "_mc"])
				{
					/*
					
					*/
					button_mc = container_mc["button_" + i + "_mc"];
					button_mc.gotoAndStop(0);
					button_mc.name = "button_" + i + "_mc";
					/*
					
					*/
					if(i == _value_num)
					{
						/*
						
						*/
						button_mc.mouseEnabled = false;
						button_mc.mouseChildren = false;
						button_mc.cursor = "default";
						button_mc.removeEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(1);
						}
					}
					else
					{
						/*
						
						*/
						button_mc.mouseEnabled = true;
						button_mc.mouseChildren = true;
						button_mc.cursor = "pointer";
						button_mc.addEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(0);
						}
					}
				}
				/*
				
				*/
				i++;
			}
		}
		/*
		
		*/
		function _onClickButtonMcFunc(event)
		{
			var current_mc = event.currentTarget;
			var temp_arr = current_mc.name.split("_");
			_updateValueFunc(temp_arr[1]);
		}
		/*
		 
		*/
		function _updateValueFunc(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			if(value_num < 0)
			{
				value_num = 0;
			}
			else if(value_num >= _totalButtons_num)
			{
				value_num = Number(_totalButtons_num - 1);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateButtonsFunc();
			/*
			
			*/
			var user_event = new createjs.Event("change_radio_button");
			user_event.numberValue = _value_num;
			_that.dispatchEvent(user_event);
		}
		/*
		
		*/
		function _getValueFunc()
		{
			return _value_num;
		}
		/*
		
		*/
		_updateButtonsFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.radio_button_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.GravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		var body_mc = this.body_mc;
		body_mc.gotoAndStop(0);
		var example_mc = body_mc.example_mc;
		example_mc.gotoAndStop(0);
		example_mc.visible = false;
		/*
		переменные
		*/
		var _that = this;
		var _particleMaxSpeed_num = 4;
		var _particleFadeSpeed_num = 0.01;
		var _particleTotal_num = 25;
		var _particleRange_num = 100;
		var _gravity_num = 0.4;
		/*
		функция добавления частиц
		*/
		function _createExplosionFunc()
		{
			/*
			
			*/
			var particle_mc;
			var i = 0;
			/*
			
			*/
			while (i < _particleTotal_num)
			{
				/*
				
				*/
				var particle_mc = new lib.ParticleGravityExplosionMC();
				body_mc.addChild(particle_mc);
				particle_mc.gotoAndStop(0);
				particle_mc.gotoAndStop(Math.floor(Math.random() * particle_mc.totalFrames));
				particle_mc.x = 0;
				particle_mc.y = 0;
				particle_mc.rotation = Math.random() * 360;
				particle_mc.alpha = Math.random() * (1 - 0.5) + 0.5;
				/*
				
				*/
				particle_mc.boundyLeft_num = - _particleRange_num;
				particle_mc.boundyTop_num = - _particleRange_num;
				particle_mc.boundyRight_num = _particleRange_num;
				particle_mc.boundyBottom_num = _particleRange_num;
				/*
				
				*/
				particle_mc.speedX_num = Math.random() * _particleMaxSpeed_num - Math.random() * _particleMaxSpeed_num;
				particle_mc.speedY_num = Math.random() * _particleMaxSpeed_num - (Math.random() * _particleMaxSpeed_num);
				particle_mc.speedX_num *= _particleMaxSpeed_num;
				particle_mc.speedY_num *= _particleMaxSpeed_num;
				/*
				
				*/
				particle_mc.fadeSpeed_num = Math.random() * _particleFadeSpeed_num;
				/*
				
				*/
				particle_mc.addEventListener("tick", _onTickParticleFunc, false);
				/*
				
				*/
				i++;
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickParticleFunc(event)
		{
			/*
			получаем частицу
			*/
			var target_mc = event.target;
			//target_mc.gotoAndStop(0);
			/*
			
			*/
			target_mc.alpha -= target_mc.fadeSpeed_num;
			target_mc.x += target_mc.speedX_num;
			target_mc.y += target_mc.speedY_num;
			/*
			
			*/
			if(target_mc.speedY_num < _particleMaxSpeed_num)
			{
				target_mc.speedY_num += _gravity_num;
			}
			/*
			
			*/
			if (target_mc.alpha <= 0 ||	target_mc.x < target_mc.boundyLeft_num || target_mc.x > target_mc.boundyRight_num || target_mc.y < target_mc.boundyTop_num || target_mc.y > target_mc.boundyBottom_num)
			{
				/*
				
				*/
				target_mc.parent.removeChild(target_mc);
				/*
				
				*/
				_particleTotal_num--;
				if(_particleTotal_num <= 0)
				{
					_that.parent.removeChild(_that);
				}
			}
		}
		/*
		запускаем
		*/
		_createExplosionFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.gravity_explosion_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.sound_1_mc();

	this.instance_1 = new lib.sound_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApNOEQhXgBg9g9Qg9g+gBhWIAA1jQABhWA9g+QA9g9BXgBISbAAQBWABA+A9QA9A+ABBWIAAVjQgBBWg9A+Qg+A9hWABg");
	this.shape.setTransform(0,-9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect, rect, rect, rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(0,0,0.909,0.909);

	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:0.909,scaleY:0.909,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-372.6,-230.8,504.5,461.7);
p.frameBounds = [rect, new cjs.Rectangle(-110,-40,220,80), new cjs.Rectangle(-100,-36.3,200,72.7), new cjs.Rectangle(-110,-40,220,80)];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.free_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.RedirectScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.redirect_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_mc = new lib.preloader_5_mc();
	this.logo_mc.setTransform(400,260);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(1));

	// play
	this.play_mc = new lib.preloader_12_mc();
	this.play_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_9_mc();
	this.indicator_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.83,scaleY:0.83},14).to({scaleX:1,scaleY:1},15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-110.6,-58.2,118.6,118.6), new cjs.Rectangle(-109.3,-57.5,117.2,117.2), new cjs.Rectangle(-107.9,-56.8,115.7,115.7), new cjs.Rectangle(-106.6,-56.1,114.3,114.3), new cjs.Rectangle(-105.3,-55.4,112.9,112.9), new cjs.Rectangle(-104,-54.7,111.5,111.5), new cjs.Rectangle(-102.6,-54,110,110), new cjs.Rectangle(-101.3,-53.3,108.6,108.6), new cjs.Rectangle(-99.9,-52.6,107.2,107.2), new cjs.Rectangle(-98.6,-51.9,105.7,105.7), new cjs.Rectangle(-97.3,-51.2,104.3,104.3), new cjs.Rectangle(-95.9,-50.5,102.9,102.9), new cjs.Rectangle(-94.6,-49.8,101.5,101.5), new cjs.Rectangle(-93.3,-49.1,100,100), new cjs.Rectangle(-94.5,-49.8,101.4,101.4), new cjs.Rectangle(-95.8,-50.4,102.7,102.7), new cjs.Rectangle(-97,-51.1,104,104), new cjs.Rectangle(-98.3,-51.7,105.4,105.4), new cjs.Rectangle(-99.5,-52.4,106.7,106.7), new cjs.Rectangle(-100.7,-53,108,108), new cjs.Rectangle(-102,-53.7,109.4,109.4), new cjs.Rectangle(-103.2,-54.4,110.7,110.7), new cjs.Rectangle(-104.5,-55,112,112), new cjs.Rectangle(-105.7,-55.7,113.4,113.4), new cjs.Rectangle(-107,-56.3,114.7,114.7), new cjs.Rectangle(-108.2,-57,116,116), new cjs.Rectangle(-109.5,-57.6,117.4,117.4), new cjs.Rectangle(-110.7,-58.3,118.7,118.7), new cjs.Rectangle(-112,-59,120,120)];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(-27,53.1,0.75,0.75,-45,0,0,-0.1,0.1);
	this.pointer_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.pointer_1).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// decor
	this.instance = new lib.frame_location_2_mc();
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// graph
	this.instance_1 = new lib.location_0_img();
	this.instance_1.setTransform(-80,-95);

	this.instance_2 = new lib.location_1_1_img();
	this.instance_2.setTransform(-80,-95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDPnIAA/NIcHAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-100,180,200);
p.frameBounds = [rect, new cjs.Rectangle(-117.7,-100,207.7,244.8), new cjs.Rectangle(-90,-100,180,200)];


(lib.indicator_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_1_mc();
	this.indicator_mc.setTransform(-110,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-47,280,87);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_2
	this.hero_2 = new lib.cookie_mc();
	this.hero_2.setTransform(545,442.3,0.606,0.606,0,0,0,0,-14.4);

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(1).to({x:270},0).wait(1));

	// graph
	this.instance = new lib.girl_mc();
	this.instance.setTransform(540.2,345,1,1,0,0,0,-9.8,35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({x:265.2},0).wait(1));

	// hero_1
	this.hero_1 = new lib.banka_mc();
	this.hero_1.setTransform(135.1,334.9,0.506,0.506,0,0,0,0.1,9.6);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1).to({x:525.1},0).wait(1));

	// hero_3
	this.hero_3 = new lib.gnom_mc();
	this.hero_3.setTransform(295,285,0.806,0.806);

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(1).to({x:685},0).wait(1));

	// graph
	this.instance_1 = new lib.table_2_mc();
	this.instance_1.setTransform(200,560,0.761,0.761);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1).to({x:590},0).wait(1));

	// bg
	this.instance_2 = new lib.background_3_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-17,1200,757);
p.frameBounds = [rect, rect];


(lib.filters_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hint
	this.instance = new lib.animation_hint_filter_mc();
	this.instance.setTransform(-105,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(50));

	// animation
	this.instance_1 = new lib.filters_body_open_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:0.801},19).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-164.5,239.5,189.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_container_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.exit_mc = new lib.filters_exit_mc();
	this.exit_mc.setTransform(0,-145);

	this.open_mc = new lib.filters_open_mc();
	this.open_mc.setTransform(0,-155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.open_mc},{t:this.exit_mc}]}).wait(1));

	// title
	this.instance = new lib.corner_filters_mc();
	this.instance.setTransform(118,-58,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// filters
	this.filters_mc = new lib.radio_button_1_mc();
	this.filters_mc.setTransform(-120,-65);

	this.timeline.addTween(cjs.Tween.get(this.filters_mc).wait(1));

	// bg
	this.instance_1 = new lib.filters_bg_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-319.5,395.3,449.5);
p.frameBounds = [rect];


(lib.filters_animation_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{open:0,exit:9});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(10).call(this.frame_19).wait(1));

	// animation
	this.filters_container_mc = new lib.filters_container_mc();
	this.filters_container_mc.setTransform(400,730);

	this.timeline.addTween(cjs.Tween.get(this.filters_container_mc).to({y:450},9).to({y:730},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(205.5,410.5,395.3,449.5);
p.frameBounds = [rect, new cjs.Rectangle(205.5,379.4,395.3,449.5), new cjs.Rectangle(205.5,348.3,395.3,449.5), new cjs.Rectangle(205.5,317.2,395.3,449.5), new cjs.Rectangle(205.5,286.1,395.3,449.5), new cjs.Rectangle(205.5,255,395.3,449.5), new cjs.Rectangle(205.5,223.9,395.3,449.5), new cjs.Rectangle(205.5,192.7,395.3,449.5), new cjs.Rectangle(205.5,161.6,395.3,449.5), new cjs.Rectangle(205.5,130.5,395.3,449.5), new cjs.Rectangle(205.5,158.5,395.3,449.5), new cjs.Rectangle(205.5,186.5,395.3,449.5), new cjs.Rectangle(205.5,214.5,395.3,449.5), new cjs.Rectangle(205.5,242.5,395.3,449.5), new cjs.Rectangle(205.5,270.5,395.3,449.5), new cjs.Rectangle(205.5,298.5,395.3,449.5), new cjs.Rectangle(205.5,326.5,395.3,449.5), new cjs.Rectangle(205.5,354.5,395.3,449.5), new cjs.Rectangle(205.5,382.5,395.3,449.5), new cjs.Rectangle(205.5,410.5,395.3,449.5)];


(lib.dressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc();
	this.next_mc.setTransform(210,10);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-210,10);

	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-500);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_1},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(-120,260);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-530,-550,820,860);
p.frameBounds = [rect];


(lib.dressupPanel_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_2_mc();
	this.next_mc.setTransform(120,146);

	this.prev_mc = new lib.prev_2_mc();
	this.prev_mc.setTransform(-120,146);

	this.set_1 = new lib.set_0_mc();
	this.set_1.setTransform(0,-500);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_1},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// decor
	this.instance = new lib.table_mc();
	this.instance.setTransform(-160,260);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance_1 = new lib.wardrobe_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-570,-550,820,893.5);
p.frameBounds = [rect];


(lib.bg_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_title_img();
	this.instance.setTransform(-185,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.banka_main();
	this.instance_1.setTransform(-2,-136.5,0.368,0.368,0,0,0,-0.1,9.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-216.4,370,326.5);
p.frameBounds = [rect];


(lib.animation_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-185,-216.4,370,326.5);
p.frameBounds = [rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,920);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(400,820,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(590,550,0.727,0.727);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(710,510);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,40);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.play_btn},{t:this.instruction_btn},{t:this.credits_btn},{t:this.freeGames_mc},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// title
	this.instance = new lib.animation_title_mc();
	this.instance.setTransform(620,350);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// heroes
	this.instance_1 = new lib.heroes_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// decor
	this.instance_2 = new lib.lower_shadow_mc();
	this.instance_2.setTransform(-200,400);
	this.instance_2.alpha = 0.602;
	this.instance_2.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// decor
	this.snowfall_comp = new lib.snowfall_1_mc();
	this.snowfall_comp.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.snowfall_comp).wait(1));

	// bg
	this.instance_3 = new lib.background_3_img();
	this.instance_3.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-400,-190.8,1600,1191.9);
p.frameBounds = [rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(370.2,495.1,1,1,60,0,0,0.1,-0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{regX:0.1,regY:-0.1,rotation:60,x:370.2,y:495.1,skewX:0,skewY:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:415,y:280,skewX:-60,skewY:120}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0.1,regY:0.1,rotation:30,x:480.1,y:495.2,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:15,x:320,y:280,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:145,y:465,skewX:-45,skewY:135}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:45,x:620,y:430,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:520,y:290,skewX:0,skewY:180}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:245,y:495,skewX:-45,skewY:135}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:375,y:490,skewX:-60,skewY:120}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:200,y:150,skewX:15,skewY:-165}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0.1,regY:0.1,rotation:0,x:150,y:460.2,skewX:-30,skewY:150}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:415,y:240,skewX:-15,skewY:165}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:45,x:615,y:315,skewX:0,skewY:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,rotation:0,x:340,y:-80,skewX:0,skewY:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_15_mc();
	this.object_2.setTransform(290,285,0.904,0.904,0,-68.5,111.5);

	this.object_4 = new lib.arrow_16_mc();
	this.object_4.setTransform(460.1,145.1,0.723,0.723,0,-50.8,129.2,0,0.1);

	this.object_12 = new lib.arrow_17_mc();
	this.object_12.setTransform(495,200,1,1,180);

	this.object_13 = new lib.arrow_18_mc();
	this.object_13.setTransform(490.1,140.1,0.813,0.813,-135,0,0,-0.1,0);

	this.object_15 = new lib.arrow_19_mc();
	this.object_15.setTransform(495,195,0.814,0.813,180);

	this.object_16 = new lib.arrow_20_mc();
	this.object_16.setTransform(485.1,155,0.813,0.813,-135,0,0,-0.1,0.1);

	this.object_18 = new lib.arrow_21_mc();
	this.object_18.setTransform(395,170,0.851,0.851,0,120,-60);

	this.object_21 = new lib.arrow_22_mc();
	this.object_21.setTransform(650,235,0.746,0.746);

	this.object_23 = new lib.arrow_23_mc();
	this.object_23.setTransform(660,270,0.859,0.859);

	this.object_24 = new lib.arrow_24_mc();
	this.object_24.setTransform(335.1,190,0.833,0.833,0,-30,150,-0.1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[]},1).to({state:[{t:this.object_12}]},7).to({state:[{t:this.object_13}]},1).to({state:[]},1).to({state:[{t:this.object_15}]},1).to({state:[{t:this.object_16}]},1).to({state:[]},1).to({state:[{t:this.object_18}]},1).to({state:[]},1).to({state:[{t:this.object_21}]},2).to({state:[]},1).to({state:[{t:this.object_23}]},1).to({state:[{t:this.object_24}]},1).to({state:[]},1).wait(2));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:418,y:450}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:418,y:140}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:640,y:380}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:640,y:90}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.hero_3 = new lib.gnom_mc();
	this.hero_3.setTransform(155,360);
	this.hero_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.hero_3).wait(25).to({_off:false},0).wait(1));

	// tools
	this.dressupPanel_26_mc = new lib.dressupPanel_3_mc();
	this.dressupPanel_26_mc.setTransform(520,300);
	this.dressupPanel_26_mc._off = true;

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_26_mc).wait(25).to({_off:false},0).wait(1));

	// objects
	this.object_1 = new lib.object_1_3_mc();
	this.object_1.setTransform(385,520);

	this.object_3 = new lib.object_3_3_mc();
	this.object_3.setTransform(401,346);

	this.object_5 = new lib.object_5_3_mc();
	this.object_5.setTransform(540,521);

	this.object_6 = new lib.object_6_3_mc();
	this.object_6.setTransform(418,302);

	this.object_7 = new lib.object_7_3_mc();
	this.object_7.setTransform(115,497);

	this.object_8 = new lib.object_8_3_mc();
	this.object_8.setTransform(422,300);

	this.object_9 = new lib.object_9_3_mc();
	this.object_9.setTransform(678,490);

	this.object_10 = new lib.object_10_3_mc();
	this.object_10.setTransform(418,286);

	this.object_11 = new lib.object_11_3_mc();
	this.object_11.setTransform(229,512);

	this.object_14 = new lib.object_14_3_mc();
	this.object_14.setTransform(364,515);

	this.object_17 = new lib.object_17_3_mc();
	this.object_17.setTransform(143,141);

	this.object_19 = new lib.object_19_3_mc();
	this.object_19.setTransform(115,490);

	this.object_20 = new lib.object_20_3_mc();
	this.object_20.setTransform(640,237);

	this.object_22 = new lib.object_22_3_mc();
	this.object_22.setTransform(350.2,199.8);

	this.object_25 = new lib.object_25_3_mc();
	this.object_25.setTransform(635,336);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[{t:this.object_11}]},1).to({state:[]},1).to({state:[{t:this.object_14}]},2).to({state:[]},1).to({state:[{t:this.object_17}]},2).to({state:[]},1).to({state:[{t:this.object_19}]},1).to({state:[{t:this.object_20}]},1).to({state:[]},1).to({state:[{t:this.object_22}]},1).to({state:[]},1).to({state:[{t:this.object_25}]},2).to({state:[]},1).wait(1));

	// objects
	this.subject_1 = new lib.subject_1_3_mc();
	this.subject_1.setTransform(408.3,318.2);

	this.subject_2 = new lib.subject_2_3_mc();
	this.subject_2.setTransform(408.3,305.9);

	this.subject_3 = new lib.subject_3_3_mc();
	this.subject_3.setTransform(408.3,299);

	this.subject_4 = new lib.subject_4_3_mc();
	this.subject_4.setTransform(397.8,302.5);

	this.subject_5 = new lib.subject_5_3_mc();
	this.subject_5.setTransform(397.8,302.5);

	this.subject_6 = new lib.subject_6_3_mc();
	this.subject_6.setTransform(397.8,302.5);

	this.subject_7 = new lib.subject_7_3_mc();
	this.subject_7.setTransform(397.8,302.5);

	this.subject_8 = new lib.anim_gnom15();
	this.subject_8.setTransform(248.9,250.9);

	this.subject_9 = new lib.subject_9_3_mc();
	this.subject_9.setTransform(397.8,302.5);

	this.subject_10 = new lib.subject_10_3_mc();
	this.subject_10.setTransform(288.3,302.5);

	this.subject_11 = new lib.subject_11_3_mc();
	this.subject_11.setTransform(380,302.5);

	this.subject_12 = new lib.subject_12_3_mc();
	this.subject_12.setTransform(422.2,302.5);

	this.subject_13 = new lib.subject_13_3_mc();
	this.subject_13.setTransform(422.2,302.5);

	this.subject_14 = new lib.subject_14_3_mc();
	this.subject_14.setTransform(380,302.5);

	this.subject_15 = new lib.subject_15_3_mc();
	this.subject_15.setTransform(406.2,289.9);

	this.subject_16 = new lib.subject_16_3_mc();
	this.subject_16.setTransform(439.6,289.9);

	this.subject_17 = new lib.subject_17_3_mc();
	this.subject_17.setTransform(348.6,289.9);

	this.subject_18 = new lib.subject_18_3_mc();
	this.subject_18.setTransform(426.1,309.4);

	this.subject_19 = new lib.subject_19_3_mc();
	this.subject_19.setTransform(426.1,322.8);

	this.subject_20 = new lib.anim_gnom38();
	this.subject_20.setTransform(248.9,250.9);

	this.subject_21 = new lib.subject_21_3_mc();
	this.subject_21.setTransform(395.3,237.3);

	this.subject_22 = new lib.subject_22_3_mc();
	this.subject_22.setTransform(375.3,237.3);

	this.subject_23 = new lib.subject_23_3_mc();
	this.subject_23.setTransform(375.3,238.3);

	this.subject_24 = new lib.subject_24_3_mc();
	this.subject_24.setTransform(264.8,261.6);

	this.subject_25 = new lib.subject_25_3_mc();
	this.subject_25.setTransform(333.3,221.8);

	this.instance_1 = new lib.background_3_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.subject_20}]},1).to({state:[{t:this.subject_21}]},1).to({state:[{t:this.subject_22}]},1).to({state:[{t:this.subject_23}]},1).to({state:[{t:this.subject_24}]},1).to({state:[{t:this.subject_25}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(76.9,-329.4,662.9,944.4);
p.frameBounds = [rect, new cjs.Rectangle(76.9,-329.4,662.9,912.7), new cjs.Rectangle(76.9,-329.4,662.9,938), rect=new cjs.Rectangle(55.9,-329.4,683.9,938), rect, rect, new cjs.Rectangle(25,-329.4,714.7,938), new cjs.Rectangle(55.9,-139,683.9,747.6), new cjs.Rectangle(55.9,-329.4,722.2,938), new cjs.Rectangle(55.9,-329.4,576.2,938), new cjs.Rectangle(55.9,-329.4,648.3,941.4), rect=new cjs.Rectangle(55.9,-329.4,732.7,938), rect, new cjs.Rectangle(55.9,-329.4,648.3,938), new cjs.Rectangle(55.9,-329.4,700.7,912.7), new cjs.Rectangle(55.9,-329.4,767.4,912.7), new cjs.Rectangle(-17,-329.4,658.4,912.7), new cjs.Rectangle(76.9,-329.4,698.6,912.7), new cjs.Rectangle(20,-329.4,755.4,914.4), new cjs.Rectangle(128.9,-139,691.2,559), new cjs.Rectangle(15.2,-329.4,760.2,741.6), new cjs.Rectangle(15.2,-329.4,720.1,741.6), new cjs.Rectangle(15.2,-329.4,753.8,741.6), new cjs.Rectangle(15.2,-329.4,506.8,741.6), new cjs.Rectangle(15.2,-329.4,694.8,740.4), new cjs.Rectangle(-200,-329.4,1200,939.4)];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(140.2,425,1,1,0,-60,120,-0.1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{regX:-0.1,regY:0.1,skewX:-60,skewY:120,x:140.2,y:425,rotation:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:-75,skewY:105,x:258,y:478,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:-75,skewY:105,x:500,y:470,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:660,y:450,rotation:60}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:30,skewY:-150,x:185,y:235,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:620,y:140,rotation:15}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:595,y:290,rotation:30}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:690,y:240,rotation:15}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:60,skewY:-120,x:410,y:325,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:60,skewY:-120,x:438,y:310,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:265,y:110,rotation:-45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0.2,skewX:0,skewY:0,x:440.2,y:330.1,rotation:-60}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0.1,regY:0.1,skewX:0,skewY:0,x:370,y:140.1,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:155,y:465,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:335,y:490,rotation:30}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:550,y:470,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_3 = new lib.arrow_7_mc();
	this.object_3.setTransform(460.1,185.1,0.813,0.813,135,0,0,0,-0.1);

	this.object_5 = new lib.arrow_8_mc();
	this.object_5.setTransform(420,180,1,1,0,180,0);

	this.object_7 = new lib.arrow_9_mc();
	this.object_7.setTransform(510,160,0.798,0.798,0,0,180);

	this.object_9 = new lib.arrow_10_mc();
	this.object_9.setTransform(590.2,180.2,0.74,0.74,30,0,0,0.3,0.1);

	this.object_15 = new lib.arrow_11_mc();
	this.object_15.setTransform(570,255,1,1,0,135,-45);

	this.object_16 = new lib.arrow_12_mc();
	this.object_16.setTransform(385,207);

	this.object_24 = new lib.arrow_13_mc();
	this.object_24.setTransform(420,235,0.746,0.746);

	this.object_28 = new lib.arrow_14_mc();
	this.object_28.setTransform(540,270,0.74,0.74,180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_3}]},2).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[]},1).to({state:[{t:this.object_7}]},1).to({state:[]},1).to({state:[{t:this.object_9}]},1).to({state:[]},1).to({state:[{t:this.object_15}]},5).to({state:[{t:this.object_16}]},1).to({state:[]},1).to({state:[{t:this.object_24}]},7).to({state:[]},1).to({state:[{t:this.object_28}]},3).to({state:[]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:417,y:365}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:420,y:55,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:385,y:360}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:385,y:60,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:406,y:435}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:294,y:69.1,regX:-0.1,regY:0.1,rotation:-51.7}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:405,y:440}},{t:this.instance,p:{scaleX:0.521,scaleY:0.52,x:410.1,y:235,regX:0.2,regY:-0.1,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260,regX:0,regY:0,rotation:0}}]},1).wait(1));

	// objects
	this.hero_2 = new lib.cookie_mc();
	this.hero_2.setTransform(640.1,461.1,0.606,0.606,0,0,0,0.1,0.1);
	this.hero_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.hero_2).wait(28).to({_off:false},0).wait(1));

	// tools
	this.dressupPanel_29_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_29_mc.setTransform(260,300);
	this.dressupPanel_29_mc._off = true;

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_29_mc).wait(28).to({_off:false},0).wait(1));

	// objects
	this.object_1 = new lib.object_1_2_mc();
	this.object_1.setTransform(112,500);

	this.object_2 = new lib.object_2_2_mc();
	this.object_2.setTransform(257,508);

	this.object_4 = new lib.object_4_2_mc();
	this.object_4.setTransform(495,500);

	this.object_6 = new lib.object_6_2_mc();
	this.object_6.setTransform(688,487);

	this.object_8 = new lib.object_8_2_mc();
	this.object_8.setTransform(420,220);

	this.object_10 = new lib.object_10_2_mc();
	this.object_10.setTransform(152.7,219.4);

	this.object_11 = new lib.object_11_2_mc();
	this.object_11.setTransform(386,210);

	this.object_12 = new lib.object_12_2_mc();
	this.object_12.setTransform(672,148);

	this.object_13 = new lib.object_13_2_mc();
	this.object_13.setTransform(649,304);

	this.object_14 = new lib.object_14_2_mc();
	this.object_14.setTransform(744,260);

	this.object_17 = new lib.object_17_2_mc();
	this.object_17.setTransform(405,212);

	this.object_18 = new lib.object_18_2_mc();
	this.object_18.setTransform(432,271);

	this.object_19 = new lib.object_19_2_mc();
	this.object_19.setTransform(275,101);

	this.object_20 = new lib.object_20_2_mc();
	this.object_20.setTransform(435,245);

	this.object_21 = new lib.object_21_2_mc();
	this.object_21.setTransform(408,208);

	this.object_22 = new lib.object_22_2_mc();
	this.object_22.setTransform(190,514);

	this.object_23 = new lib.object_23_2_mc();
	this.object_23.setTransform(410,225);

	this.object_25 = new lib.object_25_2_mc();
	this.object_25.setTransform(386,518);

	this.object_26 = new lib.object_26_2_mc();
	this.object_26.setTransform(409,218);

	this.object_27 = new lib.object_27_2_mc();
	this.object_27.setTransform(602,512);

	this.instance_1 = new lib.girl_mc();
	this.instance_1.setTransform(635.2,355,1,1,0,0,0,-9.8,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_8}]},1).to({state:[]},1).to({state:[{t:this.object_10}]},1).to({state:[{t:this.object_11}]},1).to({state:[{t:this.object_12}]},1).to({state:[{t:this.object_13}]},1).to({state:[{t:this.object_14}]},1).to({state:[]},1).to({state:[{t:this.object_17}]},2).to({state:[{t:this.object_18}]},1).to({state:[{t:this.object_19}]},1).to({state:[{t:this.object_20}]},1).to({state:[{t:this.object_21}]},1).to({state:[{t:this.object_22}]},1).to({state:[{t:this.object_23}]},1).to({state:[]},1).to({state:[{t:this.object_25}]},1).to({state:[{t:this.object_26}]},1).to({state:[{t:this.object_27}]},1).to({state:[]},1).to({state:[{t:this.instance_1}]},1).wait(1));

	// objects
	this.subject_1 = new lib.subject_1_2_mc();
	this.subject_1.setTransform(420.2,320.7);

	this.subject_2 = new lib.subject_2_2_mc();
	this.subject_2.setTransform(420.2,320.7);

	this.subject_3 = new lib.subject_3_2_mc();
	this.subject_3.setTransform(420.2,320.7);

	this.subject_4 = new lib.subject_4_2_mc();
	this.subject_4.setTransform(420.2,320.7);

	this.subject_5 = new lib.subject_5_2_mc();
	this.subject_5.setTransform(420.2,301.3);

	this.subject_6 = new lib.subject_6_2_mc();
	this.subject_6.setTransform(420.2,318.4);

	this.subject_7 = new lib.subject_7_2_mc();
	this.subject_7.setTransform(420.2,305.8);

	this.subject_8 = new lib.anim_pryanik15();
	this.subject_8.setTransform(248.9,250.9);

	this.subject_9 = new lib.subject_9_2_mc();
	this.subject_9.setTransform(420.2,296.6);

	this.subject_10 = new lib.subject_10_2_mc();
	this.subject_10.setTransform(420.2,319.1);

	this.subject_11 = new lib.anim_pryanik20();
	this.subject_11.setTransform(248.9,250.9);

	this.subject_12 = new lib.subject_12_2_mc();
	this.subject_12.setTransform(420.2,296.8);

	this.subject_13 = new lib.subject_13_2_mc();
	this.subject_13.setTransform(420.2,296.8);

	this.subject_14 = new lib.subject_14_2_mc();
	this.subject_14.setTransform(420.2,296.8);

	this.subject_15 = new lib.subject_15_2_mc();
	this.subject_15.setTransform(314.8,296.8);

	this.subject_16 = new lib.subject_16_2_mc();
	this.subject_16.setTransform(288.7,311.8);

	this.instance_2 = new lib.anim_pryanik31();
	this.instance_2.setTransform(248.9,250.9);

	this.subject_18 = new lib.subject_18_2_mc();
	this.subject_18.setTransform(406.4,213.4);

	this.subject_19 = new lib.subject_19_2_mc();
	this.subject_19.setTransform(433.8,217);

	this.instance_3 = new lib.anim_pryanik35();
	this.instance_3.setTransform(248.9,250.9);

	this.subject_21 = new lib.subject_21_2_mc();
	this.subject_21.setTransform(406.4,213.4);

	this.subject_22 = new lib.subject_22_2_mc();
	this.subject_22.setTransform(396,320.2);

	this.subject_23 = new lib.anim_pryanik42();
	this.subject_23.setTransform(248.9,250.9);

	this.subject_24 = new lib.subject_24_2_mc();
	this.subject_24.setTransform(463.8,320.2,1,1,0,0,0,-6.9,0);

	this.subject_25 = new lib.subject_25_2_mc();
	this.subject_25.setTransform(463.8,320.2,1,1,0,0,0,-6.9,0);

	this.subject_26 = new lib.anim_pryanik47();
	this.subject_26.setTransform(248.9,250.9);

	this.subject_27 = new lib.subject_27_2_mc();
	this.subject_27.setTransform(463.8,315.7,1,1,0,0,0,-6.9,0);

	this.subject_28 = new lib.subject_28_2_mc();
	this.subject_28.setTransform(445.3,222.9,1,1,0,0,0,-6.9,0);

	this.instance_4 = new lib.background_3_img();
	this.instance_4.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.subject_21}]},1).to({state:[{t:this.subject_22}]},1).to({state:[{t:this.subject_23}]},1).to({state:[{t:this.subject_24}]},1).to({state:[{t:this.subject_25}]},1).to({state:[{t:this.subject_26}]},1).to({state:[{t:this.subject_27}]},1).to({state:[{t:this.subject_28}]},1).to({state:[{t:this.instance_4}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(22,-329.4,772.2,934.3);
p.frameBounds = [rect, rect=new cjs.Rectangle(46.3,-329.4,747.9,934.3), rect, new cjs.Rectangle(46.3,-329.4,747.9,939.4), rect=new cjs.Rectangle(46.3,-329.4,747.9,929.7), rect, new cjs.Rectangle(46.3,-329.4,747.9,904.6), new cjs.Rectangle(46.3,-139,747.9,714.2), new cjs.Rectangle(46.3,-329.4,747.9,904.6), new cjs.Rectangle(16.9,-329.4,777.3,904.6), new cjs.Rectangle(46.3,-139,747.9,714.2), rect=new cjs.Rectangle(46.3,-329.4,747.9,904.6), rect, new cjs.Rectangle(46.3,-329.4,782.8,904.6), new cjs.Rectangle(46.3,-329.4,672.3,904.6), new cjs.Rectangle(46.3,-329.4,484.9,904.6), new cjs.Rectangle(110,-329.4,590,781.9), new cjs.Rectangle(207.7,-329.4,452.1,766.9), new cjs.Rectangle(144.1,-329.4,515.7,744.6), new cjs.Rectangle(195,-329.4,480,786.9), new cjs.Rectangle(129.7,-329.4,553.3,710.1), new cjs.Rectangle(32.7,-329.4,646.1,953.4), new cjs.Rectangle(190,-139,488.8,735.9), new cjs.Rectangle(228,-329.4,450.8,926.3), new cjs.Rectangle(207.5,-329.4,471.3,957.4), new cjs.Rectangle(209,-139,469.8,726.9), new cjs.Rectangle(242,-329.4,455,936.4), new cjs.Rectangle(228,-329.4,459.3,731.7), new cjs.Rectangle(-200,-329.4,1200,1022.4)];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(520.1,505.2,1,1,0,-45,135,0.1,0.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{regX:0.1,regY:0.2,skewX:-45,skewY:135,x:520.1,y:505.2,rotation:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:285,y:435,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:365,y:500,rotation:30}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:265,y:185,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0.1,regY:0.1,skewX:0,skewY:0,x:485.2,y:520.1,rotation:-30}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:-45,skewY:135,x:160,y:460,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:-45,skewY:135,x:160,y:460,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:-45,skewY:135,x:540,y:455,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0.1,regY:0.1,skewX:-60,skewY:120,x:535.1,y:465.2,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:-60,skewY:120,x:315,y:470,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:-30,skewY:150,x:320,y:510,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0.1,regY:0,skewX:0,skewY:0,x:650.1,y:480.1,rotation:60}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:-45,skewY:135,x:585,y:255,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{regX:0,regY:0,skewX:0,skewY:0,x:340,y:-80,rotation:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_1_mc();
	this.object_2.setTransform(145,365.1,0.833,0.833,-57.2,0,0,-0.1,0.1);

	this.object_4 = new lib.arrow_2_mc();
	this.object_4.setTransform(285,230,0.746,0.746);

	this.object_8 = new lib.arrow_3_mc();
	this.object_8.setTransform(625.1,375.1,0.832,0.832,0,45,-135,-0.1,0);

	this.object_12 = new lib.arrow_4_mc();
	this.object_12.setTransform(430.1,230.1,0.815,0.815,0,-15,165,-0.1,0.1);

	this.object_20 = new lib.arrow_5_mc();
	this.object_20.setTransform(655.2,320.1,0.879,0.879,150,0,0,-0.1,-0.1);

	this.object_21 = new lib.arrow_6_mc();
	this.object_21.setTransform(475,305,0.855,0.855,-105);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[]},1).to({state:[{t:this.object_4}]},1).to({state:[]},1).to({state:[{t:this.object_8}]},3).to({state:[]},1).to({state:[{t:this.object_12}]},3).to({state:[]},1).to({state:[{t:this.object_20}]},7).to({state:[{t:this.object_21}]},1).to({state:[]},1).wait(2));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:275,y:400}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:275,y:100}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:569,y:400}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:575,y:60}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:577,y:400}},{t:this.instance,p:{scaleX:0.694,scaleY:0.694,x:584,y:70}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{scaleX:0.868,scaleY:0.867,x:382,y:-260}}]},1).wait(1));

	// objects
	this.hero_1 = new lib.banka_mc();
	this.hero_1.setTransform(185,354.6,0.898,0.898,0,0,0,0,9.6);
	this.hero_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(22).to({_off:false},0).wait(1));

	// tools
	this.dressupPanel_23_mc = new lib.dressupPanel_1_mc();
	this.dressupPanel_23_mc.setTransform(560,300);
	this.dressupPanel_23_mc._off = true;

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_23_mc).wait(22).to({_off:false},0).wait(1));

	// objects
	this.object_1 = new lib.object_1_1_mc();
	this.object_1.setTransform(508,515);

	this.object_3 = new lib.object_3_1_mc();
	this.object_3.setTransform(315,520);

	this.object_5 = new lib.object_5_1_mc();
	this.object_5.setTransform(400,510);

	this.object_6 = new lib.object_6_1_mc();
	this.object_6.setTransform(278,232);

	this.object_7 = new lib.object_7_1_mc();
	this.object_7.setTransform(509,515);

	this.object_9 = new lib.object_9_1_mc();
	this.object_9.setTransform(276,230);

	this.object_10 = new lib.object_10_1_mc();
	this.object_10.setTransform(130,498);

	this.object_11 = new lib.object_11_1_mc();
	this.object_11.setTransform(575,220);

	this.object_13 = new lib.object_13_1_mc();
	this.object_13.setTransform(130,500);

	this.object_14 = new lib.object_14_1_mc();
	this.object_14.setTransform(580,220);

	this.object_15 = new lib.object_15_1_mc();
	this.object_15.setTransform(450,535);

	this.object_16 = new lib.object_16_1_mc();
	this.object_16.setTransform(515,510);

	this.object_17 = new lib.object_17_1_mc();
	this.object_17.setTransform(315,495);

	this.object_18 = new lib.object_18_1_mc();
	this.object_18.setTransform(263,515);

	this.object_19 = new lib.object_19_1_mc();
	this.object_19.setTransform(666,513);

	this.object_22 = new lib.object_22_1_mc();
	this.object_22.setTransform(580,210);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_3}]},1).to({state:[]},1).to({state:[{t:this.object_5}]},1).to({state:[{t:this.object_6}]},1).to({state:[{t:this.object_7}]},1).to({state:[]},1).to({state:[{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[{t:this.object_11}]},1).to({state:[]},1).to({state:[{t:this.object_13}]},1).to({state:[{t:this.object_14}]},1).to({state:[{t:this.object_15}]},1).to({state:[{t:this.object_16}]},1).to({state:[{t:this.object_17}]},1).to({state:[{t:this.object_18}]},1).to({state:[{t:this.object_19}]},1).to({state:[]},1).to({state:[{t:this.object_22}]},2).to({state:[]},1).wait(1));

	// objects
	this.subject_1 = new lib.subject_1_1_mc();
	this.subject_1.setTransform(416.8,337);

	this.subject_2 = new lib.subject_2_1_mc();
	this.subject_2.setTransform(416.8,334.5);

	this.subject_3 = new lib.subject_3_1_mc();
	this.subject_3.setTransform(416.8,337);

	this.subject_4 = new lib.subject_4_1_mc();
	this.subject_4.setTransform(416.8,337);

	this.subject_5 = new lib.subject_5_1_mc();
	this.subject_5.setTransform(416.8,335.2);

	this.subject_6 = new lib.subject_6_1_mc();
	this.subject_6.setTransform(416.8,335.2);

	this.subject_7 = new lib.subject_7_1_mc();
	this.subject_7.setTransform(416.8,335.2);

	this.subject_8 = new lib.subject_8_1_mc();
	this.subject_8.setTransform(416.8,332.7);

	this.subject_9 = new lib.anim_svetilnik17();
	this.subject_9.setTransform(248.9,250.9);

	this.subject_10 = new lib.subject_10_1_mc();
	this.subject_10.setTransform(422.7,340.2);

	this.subject_11 = new lib.anim_svetilnik20();
	this.subject_11.setTransform(248.9,250.9);

	this.subject_12 = new lib.subject_12_1_mc();
	this.subject_12.setTransform(422.7,340.2);

	this.subject_13 = new lib.subject_13_1_mc();
	this.subject_13.setTransform(422.7,340.2);

	this.subject_14 = new lib.anim_svetilnik25();
	this.subject_14.setTransform(248.9,250.9);

	this.subject_15 = new lib.subject_15_1_mc();
	this.subject_15.setTransform(438.7,340.2);

	this.subject_16 = new lib.subject_16_1_mc();
	this.subject_16.setTransform(441.8,340.2);

	this.subject_17 = new lib.subject_17_1_mc();
	this.subject_17.setTransform(441.8,340.2);

	this.subject_18 = new lib.subject_18_1_mc();
	this.subject_18.setTransform(441.8,340.2);

	this.subject_19 = new lib.subject_19_1_mc();
	this.subject_19.setTransform(441.8,330.7);

	this.subject_20 = new lib.subject_20_1_mc();
	this.subject_20.setTransform(470.7,211.4);

	this.subject_21 = new lib.subject_21_1_mc();
	this.subject_21.setTransform(414.9,264.7);

	this.subject_22 = new lib.subject_22_1_mc();
	this.subject_22.setTransform(399.5,232.8);

	this.instance_1 = new lib.background_3_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.subject_20}]},1).to({state:[{t:this.subject_21}]},1).to({state:[{t:this.subject_22}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(91.4,-329.4,650.8,934.4);
p.frameBounds = [rect, new cjs.Rectangle(-6.5,-329.4,748.7,924.7), new cjs.Rectangle(91.4,-329.4,650.8,939.4), rect=new cjs.Rectangle(91.4,-329.4,650.8,929.7), rect, rect, new cjs.Rectangle(91.4,-329.4,650.8,958.3), new cjs.Rectangle(91.4,-329.4,684.6,924.7), new cjs.Rectangle(66,-139,676.2,734.3), new cjs.Rectangle(35,-329.4,719.6,939.6), new cjs.Rectangle(118.2,-139,656.9,749.2), new cjs.Rectangle(90.9,-329.4,663.8,939.6), new cjs.Rectangle(35,-329.4,719.6,939.6), new cjs.Rectangle(122.8,-139,647.2,749.2), new cjs.Rectangle(122.8,-329.4,631.8,994.4), new cjs.Rectangle(122.8,-329.4,638,949.4), new cjs.Rectangle(122.8,-329.4,638,954.4), new cjs.Rectangle(122.8,-329.4,638,939.6), new cjs.Rectangle(122.8,-329.4,643.2,942.4), new cjs.Rectangle(122.8,-329.4,699.3,770.7), new cjs.Rectangle(122.8,-329.4,584.3,799.3), new cjs.Rectangle(122.8,-329.4,637.2,724.8), new cjs.Rectangle(-200,-329.4,1200,972.9)];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logotype_mc();
	this.logo_btn.setTransform(100,575.1,0.529,0.529,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-17,1200,757);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(720,530,0.688,0.688);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800,0.889,0.889);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1201.4);
p.frameBounds = [rect];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(260,530,0.688,0.688);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800,0.889,0.889);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1201.4);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(560,530,0.688,0.688);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800,0.889,0.889);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_2_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1201.4);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(260,0);

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(1));

	// location_2
	this.location_2 = new lib.location_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(1));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-260,0);

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-350,-100,700,200);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,800);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// decor
	this.snowfall_comp = new lib.snowfall_1_mc();
	this.snowfall_comp.setTransform(400,300,1,1,0,0,0,400,300);

	this.timeline.addTween(cjs.Tween.get(this.snowfall_comp).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,195);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.602;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.background_1_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-280.8,1262.7,1161.9);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// filters
	this.filters_animation_mc = new lib.filters_animation_mc();
	this.filters_animation_mc.setTransform(0,600);

	this.timeline.addTween(cjs.Tween.get(this.filters_animation_mc).wait(1));

	// btn
	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(100,700);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(590,700,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(700,500);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.playAgain_btn = new lib.again_btn();
	this.playAgain_btn.setTransform(100,500);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.again_btn(), 3);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(480,550);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(320,550);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,40.1,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.prev_mc},{t:this.next_mc},{t:this.playAgain_btn},{t:this.photo_btn},{t:this.freeGames_mc},{t:this.facebook_btn}]}).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(720,-200,0.923,0.923);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(80,-200,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.102;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();
	this.photoContainer_mc.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-319.9,1262.7,1780);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "64px 'Arial'", "#FF0000");
	this.text.lineHeight = 74;
	this.text.lineWidth = 252;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();

	this.instance_1 = new lib.CopyrightScreen();

	this.instance_2 = new lib.WelcomeScreen();

	this.instance_3 = new lib.SelectionScreen();

	this.instance_4 = new lib.LocationScreen_1();

	this.instance_5 = new lib.LocationScreen_2();

	this.instance_6 = new lib.LocationScreen_3();

	this.instance_7 = new lib.RedirectScreen();

	this.instance_8 = new lib.ResultScreen();
	this.instance_8.setTransform(0,-0.3,1,1,0,0,0,0,-0.3);

	this.instance_9 = new lib.InstructionScreen();

	this.gravity_explosion_comp = new lib.GravityExplosionMC();
	this.gravity_explosion_comp.setTransform(345,50);

	this.instance_10 = new lib.TrackMove();
	this.instance_10.setTransform(270,50);

	this.instance_11 = new lib.Cursor();
	this.instance_11.setTransform(185,50);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(115.1,50,0.583,0.583,0,0,0,0.1,0);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(45.1,50,0.583,0.583,0,0,0,0.1,0);

	this.instance_12 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_11},{t:this.instance_10},{t:this.gravity_explosion_comp}]},1).to({state:[{t:this.instance_12}]},1).to({state:[]},1).wait(7));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,256.5,75.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, new cjs.Rectangle(-400,-190.8,1600,1191.9), new cjs.Rectangle(-262.6,-280.8,1262.7,1161.9), rect=new cjs.Rectangle(-262.6,-329.4,1262.7,1201.4), rect, rect, new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-262.6,-319.9,1262.7,1780), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(10,0,353,100), new cjs.Rectangle(-1200,0,3200,600), rect=null, rect, rect, rect, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,256.5,75.5);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;