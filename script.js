'Use Strict';

const heightIN = document.querySelector('.height');
const weightIN = document.querySelector('.weight');
const calc = document.querySelector('.cal');
const displayResult = document.querySelector('#result-box');

calc.addEventListener('click', function (e) {
  e.preventDefault();
  const bmi = +weightIN.value / (+heightIN.value) ** 2;

  if (bmi.toFixed(1) < 18.5) {
    displayResult.textContent = `Underweight : ${bmi.toFixed(1)}`;
  } else if (bmi.toFixed(1) > 18.5 && bmi.toFixed(1) < 24.9) {
    displayResult.textContent = `Normal : ${bmi.toFixed(1)}`;
  } else if (bmi.toFixed(1) > 25 && bmi.toFixed(1) < 29.9) {
    displayResult.textContent = `Overweight : ${bmi.toFixed(1)}`;
  } else {
    displayResult.textContent = `Obese : ${bmi.toFixed(1)}`;
  }

  weightIN.value = heightIN.value = '';
});
