const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn-calc");
const statusImage = document.getElementById("statusImage");

const imgNormal = "https://placehold.co/400x100/F7F200/000?text=Kalkulator";
const imgSuccess = "https://placehold.co/400x100/00FF00/000?text=Sukses";
const imgError = "https://placehold.co/400x100/FF0000/FFF?text=Error";

function changeImage(state) {
    if (state === "success") {
        statusImage.src = imgSuccess;
    } else if (state === "error") {
        statusImage.src = imgError;
    } else {
        statusImage.src = imgNormal;
    }
}

function clearDisplay() {
    display.value = "";
    changeImage("normal");
}

function deleteLastChar() {
    display.value = display.value.slice(0, -1);
}

function appendToDisplay(value) {
    display.value += value;
}

function calculateResult() {
    if (display.value === "") {
        changeImage("error");
        display.value = "Kosong!";
        setTimeout(clearDisplay, 1500);
        return;
    }

    try {
        let result = eval(display.value.replace(/%/g, "/100"));

        if (isFinite(result)) {
            display.value = result;
            changeImage("success");
        } else {
            throw new Error("Invalid");
        }

    } catch (e) {
        display.value = "Error";
        changeImage("error");
        setTimeout(clearDisplay, 1500);
    }
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.getAttribute("data-value");

        switch (value) {
            case "C":
                clearDisplay();
                break;
            case "DEL":
                deleteLastChar();
                break;
            case "=":
                calculateResult();
                break;
            default:
                if (statusImage.src.includes("Sukses") || statusImage.src.includes("Error")) {
                    clearDisplay();
                }
                appendToDisplay(value);
                break;
        }
    });
});

document.addEventListener("keydown", e => {
    const key = e.key;

    if ("0123456789.+-*/%".includes(key)) {
        appendToDisplay(key);
        e.preventDefault();
    } else if (key === "Enter") {
        calculateResult();
        e.preventDefault();
    } else if (key === "Backspace") {
        deleteLastChar();
        e.preventDefault();
    } else if (key === "Escape") {
        clearDisplay();
        e.preventDefault();
    }
});
