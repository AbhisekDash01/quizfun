let quizData = [
    {
        text: "What is India?",
        options: ["country", "state", "district"],
        correct: "country"
    },
    
    {
        text:"what is captical of India?",
        options: ["Bhubaneswar","Mumbai ", "Delhi"],
        correct:"All of the above" 
    }
   
    
];

/*console.log(quizData[0].text);
console.log(quizData[0].options);
console.log(quizData[0].correct);

console.log(quizData[1].text);
console.log(quizData[1].options);
console.log(quizData[1].correct);*/

//const nextquestion=document.querySelector("#nextQuestion()");
 //nextquestion.addEventListener=("click",nextQuestion);

 let currentIndex=0;
 let score=0;

 function quiz() {
   // let container=document.getElementById("quizContainer");
   let q=quizData[currentIndex];
    let questionQ1=document.getElementById("question");
    let optionQ1=document.getElementById("options");
    questionQ1.innerText= q.text;
    optionQ1.innerHTML="";
   // container.innerHTML=`<p> ${q.text} </p>`;
  
 // let question=document.getElementById("#question");
  //btn.innerHTML="";
  
  q.options.forEach(option => {
      let btn=document.createElement("button");
      btn.innerText=option;
      btn.addEventListener("click",function(){
        //console.log("correct");
        if(option===q.correct){
            score++;
            btn.disabled=true;
            document.getElementById("correct").innerText="correct";
            correct.style.color="lightgreen";
            document.getElementById("totalscore").innerText =
`Score: ${score}`;
        }
        else{
            document.getElementById("correct").innerText="wrong";
            correct.style.color="red";
        }
     
     
    });
    optionQ1.appendChild(btn);
});
 }
 
 function nextQuestion(){

    // document.getElementById("nextQuestion").innerText="next";
     currentIndex++;
     if(currentIndex<quizData.length){
         quiz();
     }
         else{
            document.getElementById("question").innerText="Quiz Finished";
            document.getElementById("options").innerText='';
            document.getElementById("correct").innerText='';
            document.getElementById("nextBtn").style.display="none";
            
         }
    }
quiz();
//let score=0;
//function finalscore(){
    //if(q.options===correct){
   //    score++;
   // }
   //document.getElementById("totalscore").innerText=score;
//}