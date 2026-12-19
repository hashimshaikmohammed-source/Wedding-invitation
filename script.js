const invitation=document.getElementById('invitation');
const openButton=document.getElementById('openButton');
const replayButton=document.getElementById('replayButton');
const hint=document.getElementById('hint');
function openInvite(){invitation.classList.add('open');hint.textContent='With joy, we invite you to celebrate with us';replayButton.hidden=false;}
function closeInvite(){invitation.classList.remove('open');hint.textContent='Tap the glowing crystal heart to open your invitation';replayButton.hidden=true;}
openButton.addEventListener('click',openInvite);
document.getElementById('leftFlap').addEventListener('click',openInvite);
document.getElementById('rightFlap').addEventListener('click',openInvite);
replayButton.addEventListener('click',closeInvite);


// Live countdown to the Nikah: 29 April 2027 at 2:00 PM (India time).
const nikahTime = new Date('2027-04-29T14:00:00+05:30').getTime();
const countdownNodes = {
  days: document.getElementById('countDays'),
  hours: document.getElementById('countHours'),
  minutes: document.getElementById('countMinutes'),
  seconds: document.getElementById('countSeconds'),
  message: document.getElementById('countdownMessage')
};
function updateNikahCountdown(){
  if(!countdownNodes.days) return;
  const remaining = nikahTime - Date.now();
  if(remaining <= 0){
    countdownNodes.days.textContent = '0';
    countdownNodes.hours.textContent = '00';
    countdownNodes.minutes.textContent = '00';
    countdownNodes.seconds.textContent = '00';
    countdownNodes.message.textContent = 'Alhamdulillah — our Nikah day has arrived!';
    return;
  }
  const totalSeconds = Math.floor(remaining / 1000);
  countdownNodes.days.textContent = Math.floor(totalSeconds / 86400);
  countdownNodes.hours.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2,'0');
  countdownNodes.minutes.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2,'0');
  countdownNodes.seconds.textContent = String(totalSeconds % 60).padStart(2,'0');
}
updateNikahCountdown();
setInterval(updateNikahCountdown,1000);


// Turn between the Nikah and Valima pages like a small invitation booklet.
const insidePages = document.querySelector('.nikah-inside');
const toValima = document.getElementById('turnToValima');
const toNikah = document.getElementById('turnToNikah');
if (insidePages && toValima && toNikah) {
  toValima.addEventListener('click', () => insidePages.classList.add('page-turned'));
  toNikah.addEventListener('click', () => insidePages.classList.remove('page-turned'));
}
