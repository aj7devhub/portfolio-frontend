import axios from "https://cdn.jsdelivr.net/npm/axios@1.6.8/+esm";

const sidebar = document.querySelector('#sidebar');
const navBar = document.querySelector('#nav-container');
const introLeft = document.querySelector('#intro-left');
const introRight = document.querySelector('#intro-right');
const form = document.querySelector('#send-form');
const menuBtn = document.querySelector('#menu');
const closeBtn = document.querySelector('#closebtn');

menuBtn.addEventListener('click', () => {
  sidebar.classList.add('active');
});

closeBtn.addEventListener('click', () => {
  sidebar.classList.remove('active');
});

setTimeout(() => navBar.classList.add('slidedownnav'), 500);
setTimeout(() => introRight.classList.add('slideinright'), 1000);
setTimeout(() => introLeft.classList.add('slideinleft'), 1500);

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);

  const data = {
    name: formData.get('username'),
    email: formData.get('email'),
    message: formData.get('message')
  };

  try {
    const response = await axios.post(
      'https://portfolio-backend-g10i.onrender.com/api/user/post-data',
      data
    );

    console.log(response.data);
    form.reset();
    showPopup(response.data.message)
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
});

const popup = document.getElementById('green-popup');

function showPopup(message) {
  popup.innerText = message
  popup.classList.add('show');

  setTimeout(() => {
    popup.classList.remove('show');
    popup.innerText = ''
  }, 2500);
}
