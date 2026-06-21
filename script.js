function calculateBMI() {
    let h = document.getElementById("height").value / 100;
    let w = document.getElementById("weight").value;

    let bmi = (w / (h * h)).toFixed(2);

    let result = "";
    let tip = "";

    if (bmi < 18.5) {
        result = "Underweight";
        tip = "Eat more food";
    } else if (bmi < 25) {
        result = "Normal";
        tip = "Good health";
    } else {
        result = "Overweight";
        tip = "Exercise";
    }

    document.getElementById("bmiResult").innerText = bmi + " (" + result + ")";
    document.getElementById("healthTip").innerText = tip;
}

function addMedicine() {
    let name = document.getElementById("medicineName").value;
    let time = document.getElementById("medicineTime").value;

    let li = document.createElement("li");
    li.innerText = name + " - " + time;

    document.getElementById("medicineList").appendChild(li);
}

function saveEmergency() {
    document.getElementById("emergencyCard").innerHTML =
        "Saved Successfully ✔️";
}

function uploadRecord() {
    let file = document.getElementById("recordFile").files[0];
    document.getElementById("recordText").innerText =
        "Uploaded: " + file.name;
}