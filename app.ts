const canvas = document.getElementById(
  "wheelCanvas"
) as HTMLCanvasElement;

const ctx = canvas.getContext("2d")!;

const namesInput = document.getElementById(
  "namesInput"
) as HTMLTextAreaElement;

const nameList = document.getElementById(
  "nameList"
)!;

const winnerName = document.getElementById(
  "winnerName"
)!;

const nameCount = document.getElementById(
  "nameCount"
)!;

const spinBtn = document.getElementById(
  "spinBtn"
)!;

const popup = document.getElementById(
  "popup"
)!;

const popupWinner = document.getElementById(
  "popupWinner"
)!;

const closePopup = document.getElementById(
  "closePopup"
)!;

let names:string[] = [];
let rotation = 0;

const colors = [
  "#ff3b3b",
  "#34d399",
  "#3b82f6",
  "#facc15",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316"
];

/* UPDATE DATA */

function updateNames():void{

  names = namesInput.value
  .split("\n")
  .map(name => name.trim())
  .filter(Boolean);

  nameCount.innerHTML =
  `${names.length} Names`;

  renderList();

  drawWheel();

}

/* DRAW WHEEL */

function drawWheel():void{

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  if(!names.length) return;

  const radius = canvas.width / 2;
  const slice = (2 * Math.PI) / names.length;

  names.forEach((name,index)=>{

    const angle = index * slice;

    ctx.beginPath();

    ctx.moveTo(radius,radius);

    ctx.arc(
      radius,
      radius,
      radius - 10,
      angle,
      angle + slice
    );

    ctx.fillStyle =
    colors[index % colors.length];

    ctx.fill();

    /* TEXT */

    ctx.save();

    ctx.translate(radius,radius);

    ctx.rotate(angle + slice / 2);

    ctx.fillStyle = "white";

    ctx.font = "bold 24px Arial";

    ctx.textAlign = "right";

    ctx.fillText(
      name,
      radius - 40,
      10
    );

    ctx.restore();

  });

}

/* NAME LIST */

function renderList():void{

  nameList.innerHTML = "";

  names.forEach((name,index)=>{

    nameList.innerHTML += `
    
      <div class="name-item">

        <div class="name-left">

          <div
          class="badge"
          style="
          background:
          ${colors[index % colors.length]}
          ">

            ${index + 1}

          </div>

          ${name}

        </div>

        <button
        class="remove"
        onclick="removeName(${index})">

          ✕

        </button>

      </div>

    `;

  });

}

/* REMOVE NAME */

(window as any).removeName =
(index:number):void => {

  names.splice(index,1);

  namesInput.value =
  names.join("\n");

  updateNames();

};

/* AUTO UPDATE */

namesInput.addEventListener(
  "input",
  updateNames
);

/* CLEAR */

document.getElementById(
  "clearBtn"
)?.addEventListener(
"click",
()=>{

  names = [];

  namesInput.value = "";

  winnerName.innerHTML = "---";

  updateNames();

});

/* SHUFFLE */

document.getElementById(
  "shuffleBtn"
)?.addEventListener(
"click",
()=>{

  names.sort(
    ()=>Math.random() - 0.5
  );

  namesInput.value =
  names.join("\n");

  updateNames();

});

/* CLOSE POPUP */

closePopup.addEventListener(
"click",
()=>{

  popup.classList.add("hidden");

});

/* SPIN */

spinBtn.addEventListener(
"click",
()=>{

  if(!names.length){

    alert("Add names first!");

    return;
  }

  const randomDegree =
  Math.floor(Math.random() * 360);

  rotation += 3600 + randomDegree;

  canvas.style.transform =
  `rotate(${rotation}deg)`;

  setTimeout(()=>{

    const finalRotation =
    rotation % 360;

    const slice =
    360 / names.length;

    const pointer =
    (360 - finalRotation + 270) % 360;

    const winnerIndex =
    Math.floor(pointer / slice)
    % names.length;

    const winner =
    names[winnerIndex];

    /* SHOW WINNER */

    winnerName.innerHTML =
    winner;

    popupWinner.innerHTML =
    winner;

    popup.classList.remove(
      "hidden"
    );

    launchConfetti();

  },6000);

});

/* CONFETTI */

function launchConfetti():void{

  for(let i=0;i<120;i++){

    const conf =
    document.createElement("div");

    conf.className =
    "confetti";

    conf.style.left =
    Math.random() * 100 + "vw";

    conf.style.background =
    colors[
      Math.floor(
        Math.random() * colors.length
      )
    ];

    conf.style.animationDuration =
    Math.random() * 3 + 2 + "s";

    document.body.appendChild(conf);

    setTimeout(
      ()=>conf.remove(),
      5000
    );

  }

}

updateNames();