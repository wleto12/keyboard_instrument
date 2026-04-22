document.body.onkeydown = function(keypress_event){
  var key = keypress_event.key;
  if (key == "t") {
    document.body.style.backgroundColor = "#FF8200";

  }
};

document.addEventListener('DOMContentLoaded', () => {
  const textEl = document.querySelector('#my-text');
  if (!textEl) return;
  let faded = false;
  document.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 't') {
      faded = !faded;
      textEl.style.opacity = faded ? '0' : '1';
    }
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const img = document.querySelector('#my-image');
  if (!img) return;
  document.addEventListener('keydown', (event) => {
    if (event.key.toLowerCase() === 't') { // press "f" key
      img.style.opacity = '1'; // fade in
    }
  });
});