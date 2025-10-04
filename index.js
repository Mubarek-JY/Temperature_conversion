let toBeConverted = document.getElementById("toBeConverted");
let CtoF = document.getElementById("CtoF");
let FtoC = document.getElementById("FtoC");
let convert = document.getElementById("convert");
let answer = document.getElementById("answer");

convert.onclick = function(){
    userValue = Number(toBeConverted.value);
    if(CtoF.checked){
        answer.textContent = `${9/5 * userValue + 32}°F`
    }
    else if(FtoC.checked){
        answer.textContent = `${5/9 * (userValue - 32)}°C`
    }
    else{
        answer.textContent = "Please select a unit"
        
    }
}

