const   secondArrow = document.querySelector('.s'),
        minuteArrow = document.querySelector('.m'),
        hourArrow   = document.querySelector('.h'),
        hoursBox    = document.querySelector('.hours'),
        minutesBox  = document.querySelector('.minutes');
  
// new Date() - отдает встроенный объект с информацией о дате и времени
function startSecundomer() {
    const time = new Date()
    const seconds = time.getSeconds()
    const minutes = time.getMinutes()
    const hours   = time.getHours()
    
    hourArrow.style = `transform: rotate(${hours * 30}deg)`
    minuteArrow.style = `transform: rotate(${minutes * 6}deg)`
    secondArrow.style = `transform: rotate(${seconds * 6}deg)`
    
    hoursBox.textContent = hours < 10 ? '0' + hours : hours
    minutesBox.textContent = minutes < 10 ? '0' + minutes : minutes
    
    setTimeout(() => startSecundomer(), 1000);
    
}
startSecundomer()


// рекурсия - это когда функция вызывает саму себя
// setTimeout() - Это встроенная функция которая добавляет задержку



const tabsItem = document.querySelectorAll('.tabsItem');
const contentItem = document.querySelectorAll('.tabsContentItem')



tabsItem.forEach((tabs, i) => {
    tabs.addEventListener('click', () => {
        removeActive()
        tabs.classList.add('active')
        contentItem[i].classList.add('active')
    })
})

function removeActive() {
    tabsItem.forEach((tabs,i) => {
        tabs.classList.remove('active')
        contentItem[i].classList.remove('active')
    })
}

// Секундамер

const stopwatchBtn = document.querySelector('.stopwatch__btn'),        // кнопка для запуска секундомера
      stopwatchHours = document.querySelector('.stopwatch__hours'),    // часы секундомера
      stopwatchMinutes = document.querySelector('.stopwatch__minutes'),// минуты секундомера
      stopwatchSeconds = document.querySelector('.stopwatch__seconds'),// секунды секундомера
      tabsLinkSpan = document.querySelector('.tabsLink__span');        // иконка над надписью "секундомер"

let timerId, // инетрвал для таймера
      sseconds = 0, mminutes = 0, hhours = 0;

function startTimer() {
    timerId = setInterval(() => {
        sseconds++;
        if (sseconds === 60) {
            sseconds = 0;
            mminutes++;
        }
        if (mminutes === 60) {
            mminutes = 0;
            hhours++;
        }
        stopwatchSeconds.textContent = sseconds < 10 ? '0' + sseconds : sseconds;
        stopwatchMinutes.textContent = mminutes < 10 ? '0' + mminutes : mminutes;
        stopwatchHours.textContent = hhours < 10 ? '0' + hhours : hhours;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerId);
}

function resetTimer() {
    stopTimer();
    sseconds = 0;
    mminutes = 0;
    hhours = 0;
    stopwatchSeconds.textContent = '00';
    stopwatchMinutes.textContent = '00';
    stopwatchHours.textContent = '00';
}

stopwatchBtn.addEventListener('click', () => {
    if (stopwatchBtn.textContent === 'start') {
        stopwatchBtn.textContent = 'stop';
        tabsLinkSpan.classList.add('active');
        tabsLinkSpan.classList.remove('active_clear');
        startTimer();
    } else if (stopwatchBtn.textContent === 'stop') {
        stopwatchBtn.textContent = 'clear';
        tabsLinkSpan.classList.remove('active');
        tabsLinkSpan.classList.add('active_clear');
        stopTimer(); // Останавливаем таймер правильно!
    } else {
        stopwatchBtn.textContent = 'start';
        tabsLinkSpan.classList.remove('active_clear');
        tabsLinkSpan.classList.remove('active');
        resetTimer(); // Сбрасываем таймер
    }
});