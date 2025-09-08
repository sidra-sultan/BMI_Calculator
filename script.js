function myClick() {
    var weight = document.getElementById("weight").value;
    var height = document.getElementById("height").value;
    var resut = document.getElementById("result");

    if(weight == 0 || height == 0){
        resut.innerHTML="Enter valid value";
        resut.style="color:red; font-style:italic;";
    }
    var Height = height* 0.3048;
    var bmi = (weight / (Height * Height)).toFixed(2);

 

    if (bmi <= 18.5){
     resut.innerHTML = "Your BMI is <span style='color:blueviolet;'>" + bmi + "</span> Underweight"; 
    }
    else if(bmi > 18.5 && bmi <= 24.9){
        resut.innerHTML = "Your BMI is <span style='color:blueviolet;'>" + bmi + "</span> Normal"; 
    }
    else if(bmi > 24.9 && bmi <= 29.9){
    resut.innerHTML = "Your BMI is <span style='color:blueviolet;'>" + bmi + "</span> Overweight ";     
    }
    else if(bmi > 29.9 && bmi <= 39.9){
      resut.innerHTML = "Your BMI is <span style='color:blueviolet;'>" + bmi + "</span> Obesity I";   
    }
    else{
    resut.innerHTML = "Your BMI is <span style='color:blueviolet;'>" + bmi + "</span> Obesity II"; 
    }
    
}
