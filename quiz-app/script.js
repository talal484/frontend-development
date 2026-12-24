const questionInput = document.getElementById('questionInput')
const optionA = document.getElementById('optA')
const optionB = document.getElementById('optB')
const optionC = document.getElementById('optC')
const optionD = document.getElementById('optD')
const correctAnswer = document.getElementById('correctAnswer')
const timeLimit = document.getElementById('timeLimit')
const submitquestion = document.querySelector('.admin-card')
const startQuizBtn = document.getElementById('startQuizBtn')
const liveQuestionOnHostSide = document.getElementById('giverCurrentQuestion')
const liveQuestionOnStudentSide = document.getElementById('takerQuestionText')
const optionContainer = document.getElementById('takerOptions')
const submitBtn = document.getElementById('submitAnswerBtn')
const timeUpBanner = document.getElementById('timeUpBanner')
const timeOnStudentSide = document.getElementById('takerTimer')
const optionNotSelected = document.getElementById('selectedOptionBanner')
const revealCorrectAnswerOfHost = document.getElementById('giverCorrectAnswer')
const revealCorrectAnswerOfStudent = document.getElementById('giverStudentAnswer')
const totalQuestions = document.getElementById('totalQuestions')
const studentScore = document.getElementById('studentScore')
const completionCard = document.getElementById('completionCard')
const takerQuizCard = document.getElementById('takerQuizCard')
const quesCountOnLiveHostPanel = document.getElementById('questionCount')
const totalQuesCountOnStudentPanel = document.getElementById('takerTracker')
const studentProgressBar = document.getElementById('takerProgressBar')
const showResultBtn = document.getElementById('showResultBtn')
const takerResultCard = document.querySelector('#takerResultCard')
const showWrongQuestions = document.querySelector('#reviewContainer')





// Questions array
const questionArray = []
let timer = 0

// Submit button to check wether the student has select option or not
let questObjectInArray = null
let selectedAnswer = null
let selectedAnswerText = null
let currentQuesIndex = 0
let revealCorrectAnswer = null
let score = 0
let answeredQuestions = 0

submitquestion.addEventListener('submit', (event) => {
  event.preventDefault()

  // Questions objects for adding in questions array
  const questionObject = {
    question: questionInput.value,

    optionA: optionA.value,
    optionB: optionB.value,
    optionC: optionC.value,
    optionD: optionD.value,

    correctAnswer: correctAnswer.value,
    timeLimit: timeLimit.value
  }

  questionArray.push(questionObject)

  // Empty the input fields
  questionInput.value = ""

  optionA.value = ""
  optionB.value = ""
  optionC.value = ""
  optionD.value = ""

  correctAnswer.value = "0"
  timeLimit.value = timeLimit.min
})



function updateProgressBar() {
  const progress = (answeredQuestions / questionArray.length) * 100
  studentProgressBar.style.width = `${progress}%`
}


// Function to move on to the next question
function nextQuestion(nextQuesIndex) {
  // Moving to next question
  nextQuesIndex++

  // To check index so that system don't exceed the array
  if (nextQuesIndex === questionArray.length) {
    takerQuizCard.classList.add('hidden')
    completionCard.classList.remove('hidden')

    return
  }

  revealCorrectAnswerOfHost.textContent = "--"
  revealCorrectAnswerOfStudent.textContent = "--"
  showQuestion(nextQuesIndex)
}

showResultBtn.addEventListener('click', () => {
  takerResultCard.classList.remove('hidden')
})

optionContainer.addEventListener('click', (optionSelected) => {
  const selectedButton = optionSelected.target.closest(".option-btn")

  if (!selectedButton) return

  selectedAnswerText = selectedButton.querySelector('.option-text').textContent
  selectedAnswer = selectedButton.dataset.answer
})


function handleAnswers() {
  if (selectedAnswer === null) {
    optionNotSelected.classList.remove('hidden')

    setTimeout(() => {
      optionNotSelected.classList.add('hidden')
    }, 2500)


  }
  else {
    clearInterval(timer)
    submitBtn.disabled = true

    revealCorrectAnswerOfStudent.textContent = selectedAnswerText


    if (questObjectInArray.correctAnswer === selectedAnswer) {
      score++
      studentScore.textContent = score
    }

    if (questObjectInArray.correctAnswer !== selectedAnswer) {

      showWrongQuestions.innerHTML += `
          <div class="wrong-question">

              <h4>Question ${currentQuesIndex + 1}</h4>

              <p>${questObjectInArray.question}</p>

              <p>
                Your answer:
                <strong>${selectedAnswerText}</strong>
              </p>

              <p>
                Correct answer:
                <strong>${revealCorrectAnswer}</strong>
              </p>

            </div>
      `
    }



    answeredQuestions++
    updateProgressBar()

    submitBtn.removeEventListener('click', handleAnswers)

    selectedAnswer = null
    selectedAnswerText = null


    nextQuestion(currentQuesIndex)
  }
}


// Function to show question
function showQuestion(index) {


  currentQuesIndex = index

  // Check if array is empty
  if (questionArray.length === 0) return


  totalQuesCountOnStudentPanel.innerHTML = `Question ${index + 1} of ${questionArray.length}`
  quesCountOnLiveHostPanel.textContent = questionArray.length
  totalQuestions.textContent = questionArray.length

  questObjectInArray = questionArray[index]
  liveQuestionOnHostSide.textContent = questObjectInArray.question

  if (questObjectInArray.correctAnswer == "0") {
    revealCorrectAnswer = questObjectInArray.optionA
  }
  else if (questObjectInArray.correctAnswer == "1") {
    revealCorrectAnswer = questObjectInArray.optionB
  }
  else if (questObjectInArray.correctAnswer == "2") {
    revealCorrectAnswer = questObjectInArray.optionC
  }
  else if (questObjectInArray.correctAnswer == "3") {
    revealCorrectAnswer = questObjectInArray.optionD
  }

  revealCorrectAnswerOfHost.textContent = revealCorrectAnswer

  liveQuestionOnStudentSide.textContent = questObjectInArray.question

  optionContainer.innerHTML = `
            <button class="option-btn" data-answer="0">
              <span>A</span>
              <span class="option-text">${questObjectInArray.optionA}</span>
            </button>

            <button class="option-btn" data-answer="1">
              <span>B</span>
              <span class="option-text">${questObjectInArray.optionB}</span>
            </button>

            <button class="option-btn" data-answer="2">
              <span>C</span>
              <span class="option-text">${questObjectInArray.optionC}</span>
            </button>

            <button class="option-btn" data-answer="3">
              <span>D</span>
              <span class="option-text">${questObjectInArray.optionD}</span>
            </button>
        `
  submitBtn.disabled = false


  // Time limit condition
  let time = questObjectInArray.timeLimit
  timeOnStudentSide.textContent = time

  timer = setInterval(() => {
    time--
    timeOnStudentSide.textContent = time

    if (time === 0) {
      clearInterval(timer)
      submitBtn.disabled = true
      timeUpBanner.classList.remove('hidden')

      setTimeout(() => {
        timeUpBanner.classList.add('hidden')
      }, 1000)

      answeredQuestions++
      updateProgressBar()

      submitBtn.removeEventListener('click', handleAnswers)

      nextQuestion(index)
    }
  }, 1000)





  submitBtn.addEventListener('click', handleAnswers)
}




// Start quiz from host side
startQuizBtn.addEventListener('click', () => {
  showQuestion(0)
})