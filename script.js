const invitation = document.getElementById('invitation');
const openButton = document.getElementById('openButton');
const replayButton = document.getElementById('replayButton');
const hint = document.getElementById('hint');
function openInvite(){
  invitation.classList.add('open');
  hint.textContent = 'With joy, we invite you to celebrate with us';
  replayButton.hidden = false;
}
function closeInvite(){
  invitation.classList.remove('open');
  hint.textContent = 'Tap the gold seal to open your invitation';
  replayButton.hidden = true;
}
openButton.addEventListener('click', openInvite);
document.getElementById('leftFlap').addEventListener('click', openInvite);
document.getElementById('rightFlap').addEventListener('click', openInvite);
replayButton.addEventListener('click', closeInvite);
