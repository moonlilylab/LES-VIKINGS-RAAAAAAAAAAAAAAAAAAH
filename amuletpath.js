const button = document.querySelector(".btn_plouf");
const amulet = document.querySelector(".amulette");
const box = document.querySelector(".section01");

var amulette1 = document.querySelector("#amulette1");
var amulette2 = document.querySelector("#amulette2");

console.log(amulet);

let bodyWidth = box.clientWidth,
    bodyHeight = box.clientHeight * 1.5,
    wClient = Math.round(bodyWidth),
    hClient = Math.round(bodyHeight);

function fall(){
    gsap.to( amulette1, {
        function(){button.classList.add("amulette--hidden");},
        y: hClient,
        ease: "power1.in",
        duration: 1.2,        
        onComplete: function(){
            // amuletteDrop.classList.remove("amulette");
            amulette1.classList.add("amulette--hidden");
            amulette2.classList.remove("amulette--hidden");
        },
    })
}

button.onclick = fall;

var elem = document.documentElement;
function openFullscreen() {
  if (elem.requestFullscreen) {
    elem.requestFullscreen();
  } else if (elem.webkitRequestFullscreen) { /* Safari */
    elem.webkitRequestFullscreen();
  } else if (elem.msRequestFullscreen) { /* IE11 */
    elem.msRequestFullscreen();
  }
}

function closeFullscreen() {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) { /* Safari */
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) { /* IE11 */
    document.msExitFullscreen();
  }
}