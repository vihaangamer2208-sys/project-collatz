let chart;


// Main Collatz Function

function startCollatz(){

    let input = document.getElementById("numberInput").value;

    let number = Number(input);


    if(number <= 0 || !Number.isInteger(number)){
        alert("Please enter a positive integer.");
        return;
    }


    let sequence = generateCollatz(number);


    animateSequence(sequence);

    updateStats(sequence);

    createGraph(sequence);

}



// Generate Collatz Sequence

function generateCollatz(n){

    let sequence = [n];


    while(n !== 1){

        if(n % 2 === 0){

            n = n / 2;

        }

        else{

            n = 3*n + 1;

        }


        sequence.push(n);

    }


    return sequence;

}



// Animate Sequence

function animateSequence(sequence){

    let box = document.getElementById("sequence");

    box.innerHTML = "";


    let index = 0;


    let timer = setInterval(()=>{


        if(index >= sequence.length){

            clearInterval(timer);

            return;

        }


        box.innerHTML += sequence[index] + " → ";

        box.scrollTop = box.scrollHeight;


        index++;


    },120);

}



// Statistics

function updateStats(sequence){


    let steps = sequence.length - 1;


    let highest = Math.max(...sequence);


    let odd = 0;

    let even = 0;


    for(let i=0;i<sequence.length-1;i++){


        if(sequence[i] % 2 === 0){

            even++;

        }

        else{

            odd++;

        }

    }



    document.getElementById("steps").innerHTML = steps;


    document.getElementById("highest").innerHTML =
    highest.toLocaleString();


    document.getElementById("odd").innerHTML = odd;


    document.getElementById("even").innerHTML = even;

	checkAchievement(sequence);
}



// Create Graph

function createGraph(sequence){


    let ctx = document
    .getElementById("collatzChart")
    .getContext("2d");



    let labels = sequence.map(
        (_,index)=>index
    );



    if(chart){

        chart.destroy();

    }



    chart = new Chart(ctx,{


        type:"line",


        data:{


            labels:labels,


            datasets:[{


                label:"Collatz Journey",

                data:sequence,


                borderWidth:3,


                tension:0.3,


                pointRadius:3


            }]

        },


        options:{


            responsive:true,


            animation:{

                duration:1500

            },


            scales:{


                x:{

                    title:{

                        display:true,

                        text:"Step Number"

                    }

                },


                y:{


                    title:{

                        display:true,

                        text:"Value"

                    }


                }


            }


        }



    });



}
function randomCollatz(){

    let randomNumber =
    Math.floor(Math.random()*1000)+1;

    document.getElementById("numberInput").value = randomNumber;

    startCollatz();
}



function compareNumbers(){

    let a =
    Number(document.getElementById("num1").value);

    let b =
    Number(document.getElementById("num2").value);


    if(a<=0 || b<=0){
        alert("Enter positive numbers");
        return;
    }


    let first = generateCollatz(a);
    let second = generateCollatz(b);


    let result = "";


    if(first.length > second.length){
        result += a + " has a longer journey.<br>";
    }
    else if(second.length > first.length){
        result += b + " has a longer journey.<br>";
    }
    else{
        result += "Both have equal journey length.<br>";
    }


    result += "<br>" + a +
    " maximum value: " +
    Math.max(...first);


    result += "<br>" + b +
    " maximum value: " +
    Math.max(...second);


    document.getElementById("comparison").innerHTML = result;

}



function checkAchievement(sequence){

    let message = "";


    if(sequence.length > 100){
        message += "🏆 Marathon Explorer<br>";
    }


    if(Math.max(...sequence) > 10000){
        message += "🏆 Mountain Climber<br>";
    }


    if(sequence.length < 15){
        message += "🏆 Speed Runner<br>";
    }


    if(message === ""){
        message = "Keep exploring!";
    }


    document.getElementById("achievement").innerHTML = message;

}