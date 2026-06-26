// my images !!
var images = [
  "cards/1.jpg",
  "cards/2.jpg",
  "cards/3.jpg",
  "cards/4.jpg",
  "cards/5.jpg",
  "cards/6.jpg",
  "cards/7.jpg",
  "cards/8.jpg",
  "cards/9.jpg",
  "cards/10.jpg"
]
//const images = ['🍕', '🎸', '🚀', '🌈', '🐬', '🎩', '⚡', '🍀'];
let flipped = [], matched = 0, moves = 0, lock = false;
let timerInt = null, seconds = 0, started = false;

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function startTimer() {
  clearInterval(timerInt);
  seconds = 0;
  timerInt = setInterval(() => {
    seconds++;
    document.getElementById('timer').textContent = seconds + 's';
  }, 1000);
}

function buildGrid() {
  clearInterval(timerInt);
  flipped = []; matched = 0; moves = 0; lock = false; started = false; seconds = 0;
  document.getElementById('moves').textContent = '0';
  document.getElementById('pairs').textContent = '0';
  document.getElementById('timer').textContent = '0s';
  document.getElementById('winBanner').classList.remove('show');

  const pairs = shuffle([...images, ...images]);
  const grid = document.getElementById('grid');
  grid.innerHTML = '';

  pairs.forEach((emoji) => {
    const wrap = document.createElement('div');
    wrap.className = 'card-wrap';
    wrap.dataset.emoji = emoji;
    wrap.innerHTML = `
      <div class="card-inner">
        <div class="card-back">?</div>
        <div class="card-front"><img src=${emoji} width='64px'</div>
      </div>`;
    wrap.addEventListener('click', () => flipCard(wrap));
    grid.appendChild(wrap);
  });
}

function flipCard(card) {
  if (lock || card.classList.contains('flipped') || card.classList.contains('matched')) return;
  if (!started) { started = true; startTimer(); }

  card.classList.add('flipped');
  flipped.push(card);

  if (flipped.length === 2) {
    lock = true;
    moves++;
    document.getElementById('moves').textContent = moves;

    const [a, b] = flipped;

    if (a.dataset.emoji === b.dataset.emoji) {
      setTimeout(() => {
        a.classList.add('matched');
        b.classList.add('matched');
        a.classList.remove('flipped');
        b.classList.remove('flipped');
        matched++;
        document.getElementById('pairs').textContent = matched;
        flipped = [];
        lock = false;

        if (matched === images.length) {
          clearInterval(timerInt);
          const banner = document.getElementById('winBanner');
          banner.textContent = `🎉 Gagné en ${moves} coups et ${seconds}s !`;
          banner.classList.add('show');
        }
      }, 500);

    } else {
      a.classList.add('wrong');
      b.classList.add('wrong');
      setTimeout(() => {
        a.classList.remove('flipped', 'wrong');
        b.classList.remove('flipped', 'wrong');
        flipped = [];
        lock = false;
      }, 900);
    }
  }
}

document.getElementById('restartBtn').addEventListener('click', buildGrid);
buildGrid();


/*var score = 0

var card1 = null
var card2 = null

var waiting = false

var allcards = images.concat(images)
allcards.sort(function() { return Math.random() - 0.5 })

var grid = document.getElementById("card-grid")

for (var i = 0; i < allcards.length; i++) {

  var newcard = document.createElement("div")
  newcard.classList.add("card")
  newcard.setAttribute("data-img", allcards[i])

  var img = document.createElement("img")
  img.src = allcards[i]
  newcard.appendChild(img)

  newcard.addEventListener("click", clickCard)
  grid.appendChild(newcard)

}

// card clicked
function clickCard() {

  // stop if we are waiting
  if (waiting == true) return

  if (this == card1) return

  if (this.classList.contains("matched")) return

  this.classList.add("flipped")

  if (card1 == null) {
    card1 = this
    return
  }

  card2 = this
  waiting = true

  // cards chek
  if (card1.getAttribute("data-img") == card2.getAttribute("data-img")) {

    // yes they match !! add a point
    card1.classList.add("matched")
    card2.classList.add("matched")
    score = score + 1
    document.getElementById("score").textContent = score

    card1 = null
    card2 = null
    waiting = false

  } else {

    // no match
    setTimeout(function() {
      card1.classList.remove("flipped")
      card2.classList.remove("flipped")
      card1 = null
      card2 = null
      waiting = false
    }, 1000)

  }

}
*/