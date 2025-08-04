
let isAdmin = false;

function showHome() {
  document.getElementById('home-view').classList.remove('hidden');
  document.getElementById('admin-view').classList.add('hidden');
  document.getElementById('login-view').classList.add('hidden');
  document.getElementById('home-btn').classList.add('active');
  document.getElementById('admin-btn').classList.remove('active');
}

function showAdmin() {
  if (isAdmin) {
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('admin-view').classList.remove('hidden');
    document.getElementById('login-view').classList.add('hidden');
  } else {
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('admin-view').classList.add('hidden');
    document.getElementById('login-view').classList.remove('hidden');
  }
  document.getElementById('home-btn').classList.remove('active');
  document.getElementById('admin-btn').classList.add('active');
}

function adminLogin() {
  const password = document.getElementById('admin-password').value.trim();
  if (password === 'admin123') {
    isAdmin = true;
    showAdmin();
  } else {
    alert('Incorrect password.');
  }
}

function handleLoginKeypress(e) {
  if (e.key === 'Enter') adminLogin();
}

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('home-btn').addEventListener('click', showHome);
  document.getElementById('admin-btn').addEventListener('click', showAdmin);
});



let cheatCount = 0;
let testLocked = false;

document.addEventListener("visibilitychange", () => {
  if (document.hidden && !testLocked) {
    cheatCount++;
    alert("Cheating detected! (" + cheatCount + "/3)");
    if (cheatCount >= 3) {
      testLocked = true;
      alert("Test locked due to repeated cheating.");
      document.getElementById('test-view').innerHTML = "<h3>Test Locked.</h3>";
    }
  }
});

function startTest(topic, questions) {
  if (testLocked) {
    document.getElementById('test-view').innerHTML = "<h3>Test Locked.</h3>";
    return;
  }
  document.getElementById('test-topic').innerText = topic;
  const qDiv = document.getElementById('test-questions');
  qDiv.innerHTML = '';
  questions.forEach((q, i) => {
    const qBox = document.createElement('div');
    qBox.innerHTML = "<p>" + (i+1) + ". " + q + "</p><input class='form-input' type='text' />";
    qDiv.appendChild(qBox);
  });
  showTestView();
}

function showTestView() {
  document.getElementById('home-view').classList.add('hidden');
  document.getElementById('admin-view').classList.add('hidden');
  document.getElementById('login-view').classList.add('hidden');
  document.getElementById('test-view').classList.remove('hidden');
}

function submitTest() {
  alert("Test submitted successfully!");
  showHome();
}
