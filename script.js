function affirmations() {
    var listOfAffirmations = [
        "I am deliberate and afraid of nothing",
        "I am a good driver and I am patient and calm",
        "I am loved and I am worthy of love",
        "I have the body I need to live my dream life",
        "I am safe and I am surrounded by love and support",
        "I love who I am and I'm excited for all that I may be",
        "doing it scared is just as brave",
        "I am becoming everything I ever wanted to be",
        "I will attract the right people by being myself",
        "I am lucky today and every day",
        "Actually, my grass is green enough",
        
    ]
    var randomNumber = Math.random()*listOfAffirmations.length
    var randomIndex = Math.floor(randomNumber)
    console.log(randomIndex)
    document.getElementById("demo").innerHTML = listOfAffirmations[randomIndex]
}

document.getElementById("myBtn").addEventListener("click", function() {
    affirmations();
  });

//https://medium.com/@nargessmi87/only-css-is-needed-to-create-this-mobile-navmenu-b4f49c834c06