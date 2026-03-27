let currentInput = '0';
let previousInput = '';
let operator = null;
let shouldResetInput = false;
let expression = '';

const resultEl = document.getElementById('result');
const expressionEl = document.getElementById('expression');

function updateDisplay() {
  resultEl.textContent = currentInput;
  resultEl.classList.toggle('small', currentInput.length > 9);
  expressionEl.textContent = expression;
}

function inputDigit(digit) {
  if (shouldResetInput) {
    currentInput = digit;
    shouldResetInput = false;
  } else {
    currentInput = currentInput === '0' ? digit : currentInput + digit;
  }
  updateDisplay();
}

function inputDecimal() {
  if (shouldResetInput) {
    currentInput = '0.';
    shouldResetInput = false;
    updateDisplay();
    return;
  }
  if (!currentInput.includes('.')) {
    currentInput += '.';
  }
  updateDisplay();
}

function inputOperator(op) {
  const opSymbols = { '/': '÷', '*': '×', '-': '−', '+': '+' };

  if (operator && !shouldResetInput) {
    performCalculation();
  }

  previousInput = currentInput;
  operator = op;
  shouldResetInput = true;
  expression = `${previousInput} ${opSymbols[op]}`;

  // Highlight active operator button
  document.querySelectorAll('.btn-operator').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  updateDisplay();
}

function performCalculation() {
  const prev = parseFloat(previousInput);
  const curr = parseFloat(currentInput);

  if (isNaN(prev) || isNaN(curr)) return;

  let result;
  switch (operator) {
    case '+': result = prev + curr; break;
    case '-': result = prev - curr; break;
    case '*': result = prev * curr; break;
    case '/':
      if (curr === 0) {
        currentInput = 'Error';
        expression = '';
        operator = null;
        updateDisplay();
        return;
      }
      result = prev / curr;
      break;
    default: return;
  }

  // Avoid floating point display issues
  result = parseFloat(result.toPrecision(12));
  currentInput = String(result);
}

function calculate() {
  if (!operator || shouldResetInput) return;

  const opSymbols = { '/': '÷', '*': '×', '-': '−', '+': '+' };
  expression = `${previousInput} ${opSymbols[operator]} ${currentInput} =`;

  performCalculation();
  operator = null;
  shouldResetInput = true;

  document.querySelectorAll('.btn-operator').forEach(btn => btn.classList.remove('active'));

  updateDisplay();
}

function clearAll() {
  currentInput = '0';
  previousInput = '';
  operator = null;
  shouldResetInput = false;
  expression = '';
  document.querySelectorAll('.btn-operator').forEach(btn => btn.classList.remove('active'));
  updateDisplay();
}

function toggleSign() {
  if (currentInput === '0' || currentInput === 'Error') return;
  currentInput = currentInput.startsWith('-')
    ? currentInput.slice(1)
    : '-' + currentInput;
  updateDisplay();
}

function percent() {
  if (currentInput === 'Error') return;
  currentInput = String(parseFloat(currentInput) / 100);
  updateDisplay();
}

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') inputDigit(e.key);
  else if (e.key === '.') inputDecimal();
  else if (e.key === '+') inputOperator('+');
  else if (e.key === '-') inputOperator('-');
  else if (e.key === '*') inputOperator('*');
  else if (e.key === '/') { e.preventDefault(); inputOperator('/'); }
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Escape') clearAll();
  else if (e.key === 'Backspace') {
    if (currentInput.length > 1 && currentInput !== 'Error') {
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
    } else {
      currentInput = '0';
      updateDisplay();
    }
  }
});
