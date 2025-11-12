import { useState } from "react";

function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  
  const [operation, setOperation] = useState('+'); 

  const [result, setResult] = useState('');

  const handleInputChange1 = (e) => {
    setNum1(e.target.value);
  };

  const handleInputChange2 = (e) => {
    setNum2(e.target.value);
  };

  const calculate = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);

  
    if (isNaN(a) || isNaN(b)) {
      setResult("Please enter valid numbers");
      return;
    }

    switch (operation) {
      case '+':
        setResult(a + b);
        break;
      case '-': 
        setResult(a - b);
        break;
      case '*':
        setResult(a * b);
        break;
      case '/':
        if (b === 0) {
          setResult("Cannot divide by zero");
        } else {
          setResult(a / b);
        }
        break;
      default:
        setResult("Invalid operation");
    }
  };
  return (
    <div>
      <div className="body">
        <div>
          <div>
            <label htmlFor="num1">
              Number 1
            </label>
            <input
              id="num1"
              type="number"
              value={num1}
              onChange={handleInputChange1}
            />
          </div>

          <div>
            <label htmlFor="num2">Number 2</label>
            <input
              id="num2"
              type="number"
              value={num2}
              onChange={handleInputChange2}
            />
          </div>

          <div>
            <label htmlFor="operation">Operation</label>
            <select 
              id="operation" 
              value={operation} 
              onChange={(e) => setOperation(e.target.value)}
            >
              <option value="+">Add (+)</option>
              <option value="-">Subtract (-)</option>
              <option value="*">Multiply (*)</option> 
              <option value="/">Divide (/)</option> 
            </select>
          </div>

          <button 
            onClick={calculate}>Calculate 
          </button>
        </div>

        <div>
          {<h1>Result: {result}</h1>}
        </div>

      </div>
    </div>
  );
}

export default App;