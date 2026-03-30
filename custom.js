function updateHijriTime() {
  const now = new Date();

  const hijriDate = new Intl.DateTimeFormat('en-US-u-ca-islamic', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  }).format(now);

  document.getElementById('hijri').innerText = hijriDate;
}

updateHijriTime();
setInterval(updateHijriTime, 1000);
// Part 2
function showPopUp() {
    window.alert('Thank you for submitting your info.')
}

// FAQ
function toggleAnswer(index) {
    const answers = document.querySelectorAll('.answer');
    answers[index].style.display =
        answers[index].style.display === 'block' ? 'none' : 'block';
}