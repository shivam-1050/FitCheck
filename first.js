
const form = document.querySelector('form');

// Submit event
form.addEventListener('submit', function (event) {

    event.preventDefault(); 
    //Stop the browser from doing something automatically.
    // this method used only during two events like - button click and submit events

    // Get height and weight
    const height = parseFloat(document.querySelector("#height").value);
    const weight = parseFloat(document.querySelector("#weight").value);

    // Select result 
    const result = document.querySelector("#result");

    // Check height
    if (isNaN(height) || height <= 0) {   //isNaN its mean is Not a number

        result.innerHTML = `Please give a valid height`;

    }

    // Check weight
    else if (isNaN(weight) || weight <= 0) {

        result.innerHTML = `Please give a valid weight`; //result is a variable , innerHTML is the change the content inside the HTML element
        //innerHTML used for display the result
    }

    // Calculate BMI
    else {

        const bmi = (weight / ((height * height) / 10000)).toFixed(2);

        // Show result
        result.innerHTML = `<h3>Your BMI: ${bmi}</h3>`;

    }

});
