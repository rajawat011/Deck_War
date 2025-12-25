let newDeck = document.getElementById("get-deck")
let draw = document.getElementById("draw-cards")
let images = document.getElementById("images")
let comp = document.getElementById("comp-score")
let user = document.getElementById("user-score")
let leftCards = document.getElementById("left")
let h1 = document.getElementById("winner")

let remaining 
let deckId = ""
let userValue = ""
let compValue = ""
let i ;
let j ;
let winner = ""
let userScore = 0
let compScore = 0

let deckArr = ['2', '3', '4', '5' , '6' ,'7', '8', '9', '10', 'JACK', 'QUEEN', 'KING', 'ACE']



newDeck.addEventListener('click',handleClick)
draw.addEventListener('click', drawCards)


function handleClick() {

    draw.disabled = false

    fetch("https://apis.scrimba.com/deckofcards/api/deck/new/shuffle/ ")
    .then(res => res.json())
    .then(data => {
        deckId = data.deck_id
        remaining = data.remaining
        leftCards.innerHTML = `Remaining cards : ${remaining}`
    })

}



function drawCards() {

    fetch(`https://apis.scrimba.com/deckofcards/api/deck/${deckId}/draw/?count=2`)
    .then(res => res.json())
    .then(data => {
        compValue = data.cards[0].value
        userValue = data.cards[1].value
        remaining = data.remaining
        images.children[0].innerHTML = `<img src = "${data.cards[0].image}" class = "user-img">`
        images.children[1].innerHTML = `<img src = "${data.cards[1].image}" class = "comp-img">`
        winning()
    })
   
}



function winning() {

    i = deckArr.indexOf(compValue)
    j = deckArr.indexOf(userValue)
    
    if( i > j) {
        compScore ++
    } else {
        userScore ++ 
    }

    render()
}



function render () {

    leftCards.innerHTML = `Remaining cards : ${remaining}`
    comp.innerHTML = `Computer: ${compScore}`
    user.innerHTML = `Me: ${userScore}`

    if(remaining === 0) {

        draw.disabled = true

        if(compScore > userScore) {
            h1.innerHTML = "computer Win!"
        } else if ( userScore > compScore) {
            h1.innerHTML = "You Win!"
           
        } else {
            h1.innerHTML = "Match tie"
        }

    }

}