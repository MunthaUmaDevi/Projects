// let userscore = 0;
// let compscore = 0;
// let userScorePara = document.querySelector("#userScore");
// let compScorePara = document.querySelector("#compScore");
// const choices = document.querySelectorAll(".game");
// const msg = document.querySelector("#msg");

// choices.forEach((choice)=>{
//     choice.addEventListener("click",() =>{
//        const choiceid = choice.getAttribute("id").toLowerCase();
//         // console.log("choice was clicked",choiceid);
//         playgame(choiceid);
//         genComputerChoice(choiceid);
//     });
// });

// const playgame = (userChoice) =>{
//     console.log("user choice = ",userChoice);
// }
// const genComputerChoice =(choiceid)=>{
//     //rock paper scissors
//     const options = ["rock","paper","scissors"];
//     const index = Math.floor(Math.random()*3);
//     compChoice = options[index].toLowerCase();
//     gameplay(compChoice);
//     compareResult(compChoice,choiceid);
// }
// const gameplay = (compChoice)=>{
//     console.log("Computer Choice = ",compChoice);
// }
// const displayResult = (output) =>{
//     msg.innerText = output;
// }
// const drawGame = () =>{
//     console.log("its a draw");
//     output = "Game was draw";
//     displayResult(output);
//      msg.style.backgroundColor="blue";
// }
// const showWinner = (userWin) =>{
//     if(userWin){
//         userscore++;
//         userScorePara.innerText = userscore;
//         output = "You won the game"
//         console.log("You win the game");
//         msg.style.backgroundColor="green";

//     }else{
//         compscore++;
//         compScorePara.innerText = compscore;
//         output = "You loose the game"
//         console.log("You loose the game");
//          msg.style.backgroundColor="red";
//     }
//     displayResult(output); 
// }
// const compareResult =(compChoice,choiceid)=>{
//    if(compChoice === choiceid){
//     drawGame();
//    }else{
//     let userWin = true;
//     if(choiceid ==="rock"){
//         userWin = compChoice  === "paper"?false:true;
//     }else if (choiceid = "paper"){
//         userWin = compChoice === "rock" ? false:true;
//     }else{
//         userWin = compChoice === "paper"?false:true;
//         }
//     showWinner(userWin);
//    }
    
// }


// class User{
//     name;
//     email;
//     viewData(name,email){
//         this.name = name;
//         this.email= email
//         console.log("Name is ",name);
//         console.log("Email is ",email);

//         console.log(this.email," ",this.name);
//     }
// }
// class Admin extends User{
//     editData(name,email){
//         this.name = name;
//         this.email = email;
//         console.log("edding name");
//         console.log("name is ",name);
//         console.log("editing email ");
//         console.log("Email is ",email)
//     }
// }
// let person1 = new User();
// person1.viewData("Uma Devi Muntha","umadevimuntha99kb@gmail.com");

// let person2 = new User();
// person2.viewData("Kadium Naveen","naveenkadium100av@gmail.com");

// let per = new Admin();
// per.viewData("Uma","dhahnol");
// per.editData("devi","adkgjaksdgn");
// per.viewData();


function getData(dataId, getNextData){
    setTimeout(()=>{
        console.log("data",dataId);
        if(getNextData){
            getNextData();
        }
    },2000);
}
getData(1,()=>{
    getData(2,()=>{
        getData(3,() =>{
            getData(4,()=>{
                getData(5);
                console.log("End of the excution")
            })
        });
    })
})