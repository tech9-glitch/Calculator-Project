let inputBox = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');
let string = '';

buttons.forEach(element => {
  element.addEventListener('click', (b) => {
    let value = b.target.innerText;

    if (value === '=') {
      try {
        string = String(eval(string));
        inputBox.value = string;
      } catch {
        inputBox.value = "Error";
        string = '';
      }
    }
    else if (value === 'AC') {
      string = '';
      inputBox.value = '0';
    }
    else if (value === 'DEL') {
      string = string.substring(0, string.length - 1);
      inputBox.value = string || '0';
    }
    else if (b.target.id === 'plusMinus') {
      if (string) {
        string = String(-eval(string));
        inputBox.value = string;
      }
    }
    else if (value === '%') {
      if (string) {
        string = String(eval(string) / 100);
        inputBox.value = string;
      }
    }
    else {
      string += value;
      inputBox.value = string;
    }
  });
});
