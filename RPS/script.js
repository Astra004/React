let userscore = 0;
let computerscore = 0;

const userscore_span = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#player-score");
const computerscorepara = document.querySelector("#computer-score");

//main function
userscore_span.forEach((choice) => {
    choice.addEventListener("click", () => {
        //console.log("choice was clicked : " + choice.id);
        playgame(choice.id);
        
    });
});

//computer choice
const computerchoice = () => {
    const choices = ["rock", "paper", "scissors"];
    const randomnumber = Math.floor(Math.random() * 3);
    console.log("computer choice : " + choices[randomnumber]);
    return choices[randomnumber];
}

//player choice
const playgame = (userchoice) => {
    console.log("user choice : " + userchoice);
    const compchoice = computerchoice();
    
    //console.log(userchoice, compchoice);

    if (userchoice === compchoice) {
        draw();
    }
    else {
        let userwin = true;
        if(userchoice === "rock"){
            //paper scissors
            userwin = compchoice === "scissors" ? true : false;
        }else if(userchoice === "paper"){
            //scissors rock
            userwin = compchoice === "rock" ? true : false;
        }else if(userchoice === "scissors"){
            //rock paper
            userwin = compchoice === "paper" ? true : false;
        }

        win(userwin);
    }

};

//draw function
const draw = () => {
    console.log("draw draw draw");
    msg.innerText = "game was a draw, play again";
    msg.style.backgroundColor = "gray";
}

//win function
const win = (userwin) => {
    if(userwin){
        userscore++;
        userscorepara.innerText = userscore;
        console.log("user wins");
        msg.innerText = "you win";
        msg.style.backgroundColor = "green";
    }else {
        computerscore++;
        computerscorepara.innerText = computerscore;
        console.log("computer wins");
        msg.innerText = "you lose";
        msg.style.backgroundColor = "red";
    }
};