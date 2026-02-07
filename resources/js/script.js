const buttons = document.querySelectorAll('#btn');
const modal = document.querySelector(".modal");
const alertEl = document.querySelector(".alert");

const loginDiv = document.querySelector(".login");
const regDiv = document.querySelector(".register");
const logForm = document.querySelector("#log_form");
const regForm = document.querySelector("#reg_form");


const users = []

buttons.forEach((btn)=> {
    btn.addEventListener('click', () => {
      modal.style.display = 'flex'
      
        if (btn.textContent === 'Register') {
            regDiv.style.display = 'block'
            loginDiv.style.display = "none";
        } else {
          loginDiv.style.display = 'block'
          regDiv.style.display = "none";
        }
    })
});

function closeModal() {
    modal.style.display = "none";
}

regForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const formInputs = Array.from( regForm.querySelectorAll('input'))

  const empty = formInputs.find((input) => input.value == '')
  if (empty) {
    callAlert(false, alertEl, `${empty.name} cant be empty`);
    return
  }
  const formFill = new FormData(regForm)
  const user = Object.fromEntries(formFill);
  users.push(user)
  callAlert(true, alertEl, 'Registration succesfull');
});

logForm.addEventListener('submit', (e) => {
  e.preventDefault()
  let password = logForm.querySelector('#password').value;
  let email = logForm.querySelector('#email').value;
  const formInputs = Array.from(logForm.querySelectorAll("input"));
  const empty = formInputs.find((input) => input.value == "");
  if (empty) {
    callAlert(false, alertEl, `${empty.name} cant be empty`);
    return;
  }
  const login = users.some((user) => user.email === email && user.password == password);
  if (login) {
    callAlert(true, alertEl, "Login Sucessful");
    
  } else {
    callAlert(false, alertEl, "incorrect user details");
  }
});

function callAlert(condition,element,msg) {
  if (condition) {
    element.style.backgroundColor = "green"
    element.children[0].textContent = msg
    element.style.right = '10px'
  } else {
    element.style.backgroundColor = "red";
    element.children[0].textContent = msg;
    element.style.right = "10px";
  }
  setTimeout(()=> {
    element.style = '';
    element.children[0].textContent = '';
  },3000)
}

