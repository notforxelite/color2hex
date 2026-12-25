const preview = document.getElementById("preview");
const red = document.getElementById("red");
const green = document.getElementById("green");
const blue = document.getElementById("blue");
const hex = document.getElementById("hex");

function toHex(n) {
	  return Number(n).toString(16).padStart(2, "0");
}

function update() {
	  const code = "#" + toHex(red.value) + toHex(green.value) + toHex(blue.value);
	  preview.style.backgroundColor = code;
	  hex.textContent = code;
}

red.addEventListener("input", update);
green.addEventListener("input", update);
blue.addEventListener("input", update);

update();

const copy = document.getElementById("copy");

copy.addEventListener("click", function () {
	  navigator.clipboard.writeText(hex.textContent);
	  copy.textContent = "Copied";
	  setTimeout(function () {
		      copy.textContent = "Copy";
		    }, 1000);
});


