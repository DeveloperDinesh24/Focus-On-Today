// --------------------------------------------------------------------------------------------------------------- //
// --------------------------------------------------------------------------------------------------------------- //
const progressBarValue = document.querySelector('#progress-bar-value')
const progressBarValueText = document.querySelector('#progress-text')
const textInputsEmptyError = document.querySelector('#set-all-goals-tip')
const checkboxList = document.querySelectorAll("input[type='checkbox']")
const textInputList = document.querySelectorAll("input[type='text']")
// --------------------------------------------------------------------------------------------------------------- //

function allInputsFilled() {
  return Array.from(textInputList).every((input) => input.value.trim() !== '')
}

function updateCheckboxState() {
  if (allInputsFilled()) {
    checkboxList.forEach((cb) => {
      cb.classList.remove('disabled')
      textInputsEmptyError.style.display = 'none'
    })
  } else {
    checkboxList.forEach((cb) => {
      cb.classList.add('disabled')
    })
  }
}

function updateProgress() {
  let total = checkboxList.length
  let completed = Array.from(checkboxList).filter((cb) =>
    cb.classList.contains('checked')
  ).length

  let percentage = (completed / total) * 100
  progressBarValue.style.width = `${percentage}%`

  if (completed > 0) {
    progressBarValueText.textContent = `${completed}/${total} Completed`
  } else {
    progressBarValueText.textContent = ''
  }
}

updateCheckboxState()

textInputList.forEach((input) => {
  input.addEventListener('input', updateCheckboxState)
})

checkboxList.forEach((checkbox) => {
  checkbox.addEventListener('click', (e) => {
    if (!allInputsFilled()) {
      e.preventDefault()
      textInputsEmptyError.style.display = 'block'

      setTimeout(() => {
        textInputsEmptyError.style.display = 'none'
      }, 3000)
      return
    }

    checkbox.classList.toggle('checked')

    if (checkbox.classList.contains('checked')) {
      checkbox.nextElementSibling.style.textDecoration = 'line-through'
    } else {
      checkbox.nextElementSibling.style.textDecoration = 'none'
    }

    updateProgress()
  })
})

updateProgress()
