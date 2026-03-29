window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script19 = function()
{
  var player = GetPlayer();

var greeting = player.GetVar("Greeting");
var name = player.GetVar("Name");
var whereFrom = player.GetVar("Whereyouarefrom");
var whereLiveNow = player.GetVar("Whereyoulivenow"); // Make sure this matches the Storyline variable name exactly
var whoYouAre = player.GetVar("Whoyouareorwhatyoudo");
var closing = player.GetVar("Closing");

var content = `
  <h2>My simple mihi</h2>

  <div class="qa-block">
    <p><strong>Greeting</strong></p>
    <p class="answer">${greeting ?? ""}</p>
  </div>

  <div class="qa-block">
    <p><strong>Name</strong></p>
    <p class="answer">${name ?? ""}</p>
  </div>

  <div class="qa-block">
    <p><strong>Where you are from</strong></p>
    <p class="answer">${whereFrom ?? ""}</p>
  </div>

  <div class="qa-block">
    <p><strong>Where you live now</strong></p>
    <p class="answer">${whereLiveNow ?? ""}</p>
  </div>

  <div class="qa-block">
    <p><strong>Who you are or what you do</strong></p>
    <p class="answer">${whoYouAre ?? ""}</p>
  </div>

  <div class="qa-block">
    <p><strong>Closing</strong></p>
    <p class="answer">${closing ?? ""}</p>
  </div>
`;

var newWin = window.open("", "", "width=800,height=600");

newWin.document.write(`
<html>
<head>
  <title>My simple mihi</title>
  <style>
    @page {
      margin: 40px;
    }

    @media print {
      body {
        margin: 0;
      }
    }

    body {
      font-family: 'Open Sans', sans-serif;
      color: #701009;
      margin: 40px;
    }

    h2 {
      margin-top: 0;
      margin-bottom: 20px;
      color: #701009;
      font-size: 24px;
    }

    .qa-block {
      page-break-inside: avoid;
      margin-bottom: 30px;
    }

    p {
      margin: 0 0 12px;
      line-height: 1.6;
      font-size: 15px;
    }

    .answer {
      color: #333;
      margin-top: 4px;
    }
  </style>
</head>
<body>
  ${content}
</body>
</html>
`);

newWin.document.close();
newWin.focus();
newWin.print();
}

};
