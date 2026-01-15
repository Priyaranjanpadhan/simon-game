//to know which colour was picked from the randomnumber
let buttonColors = ["green", "red", "yellow", "blue"];

//randomnumber choose the pattern
let gamePattern = [];

//user choose the pattern
let userClickedPattern = [];

//if started true then yes if false then no, to track if the game is started or not
let started = false;

//level of game
let level = 0;

//generating a random sequence
function randomSequence(){
    level ++; //increase the level it called
    //update the h1 value with the updated level value
    $("#level-title").text("level " + level);
    let randomNumber =  Math.floor((Math.random() * 4));
    //choosing the gamepattern using random numbers and through that random color
    let randomChoosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChoosenColor);
    $("#" + randomChoosenColor).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChoosenColor);
}

//animation effect
function animate(button){
    $("#" + button).addClass("pressed");
    setTimeout(function() {
        $("#" + button).removeClass("pressed");
    }, 50);
}
function playSound(button){
    new Audio('./sounds/' + button + '.mp3').play();
}
$(".btn").click(function(){
    let userChoosenColor = $(this).attr("id");
    userClickedPattern.push(userChoosenColor);

    animate(userChoosenColor);
    playSound(userChoosenColor);
    checkAnswer(userClickedPattern.length - 1);
});

//checking if the game started or not
$(document).keydown(function(){
    if(!started){
        $("#level-title").text("level " + level);
        randomSequence();
        started = true;
    }
});

//check if the pattern is right or wrong 
function checkAnswer(level){
    //compare the color to the user just clicked to the game's patternn
    if(userClickedPattern[level] == gamePattern[level]){
        //if the color is right then if the user check the whole sequence 
        if(userClickedPattern.length == gamePattern.length){
            userClickedPattern = [];
            //we wait for some time because if we instantly give the randomSequence it will give us color and user will have
            //difficulty to notice so we wait for some time
            setTimeout(function(){
                randomSequence();
            }, 1000);
        }
    }
    //if the color is not same
    else{
        $("h1").text("Game Over, Press Any Key to Restart");
        $("body").css("background-color", "red");
        //wait for some time then change back to the original color so that it will looks like a animation
        setTimeout(function(){
            $("body").css("background-color", "#011F3F");
        }, 100);
        new Audio('./sounds/wrong.mp3').play();
        startOver();
    }
}

//Startover function after you failed at some point
function startOver(){
    level = 0;
    userClickedPattern = [];
    gamePattern = [];
    started = false;
}