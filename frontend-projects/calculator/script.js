const numbersBtn = document.querySelectorAll('[data-number]')
const displayCurrent = document.getElementById('current')
const operatorsBtn = document.querySelectorAll('[data-operator]')
const deleteBtn = document.querySelector('#delete')
const clearDisplay = document.getElementById('clearAll')
const calculatePercentage = document.getElementById('percentage')
const equalBtn = document.getElementById('equals')

let string = ""

numbersBtn.forEach(function (numbers) {
    numbers.addEventListener('click', function () {
        string = string + numbers.dataset.number
        displayCurrent.textContent = string

        displayCurrent.scrollLeft = displayCurrent.scrollWidth
    })
})

operatorsBtn.forEach(function (operator) {
    operator.addEventListener('click', function () {
        string = string + operator.dataset.operator
        displayCurrent.textContent = string

        displayCurrent.scrollLeft = displayCurrent.scrollWidth
    })
})

deleteBtn.addEventListener('click', function () {
    if (string.length === 0) {
        string = ""
        displayCurrent.textContent = string
    }
    else {
        string = string.slice(0, (string.length - 1))
        displayCurrent.textContent = string
    }
    displayCurrent.scrollLeft = displayCurrent.scrollWidth
})


clearDisplay.addEventListener('click', function () {
    string = ""
    displayCurrent.textContent = string
    displayCurrent.scrollLeft = displayCurrent.scrollWidth
})

equalBtn.addEventListener('click', function(){
    let expression = string
    expression = expression
            .replaceAll("÷", "/")
            .replaceAll("×", "*")
            .replaceAll("−", "-")


    const result = eval(expression)

    if (!Number.isFinite(result)) {
        displayCurrent.textContent = "Error";
        string = "";
        return; 
    }

    string = result.toString()

    displayCurrent.textContent = result
    displayCurrent.scrollLeft = displayCurrent.scrollWidth
})

calculatePercentage.addEventListener('click', function(){
    const number = Number(string)
    const result = number/100

    string = result.toString()

    displayCurrent.textContent = string
    displayCurrent.scrollLeft = displayCurrent.scrollWidth
})



/*

                    Vertical Scroll	    Horizontal Scroll
How much scrolled	scrollTop	          scrollLeft
Total content	    scrollHeight	      scrollWidth
Scroll to end	scrollTop = scrollHeight  scrollLeft = scrollWidth
Visible area	    clientHeight	      clientWidth

*/

// Distance to bottom = scrollHeight - scrollTop - clientHeight