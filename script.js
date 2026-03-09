let input = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');

// Get individual buttons by ID
let acBtn = document.getElementById('Ac');
let delBtn = document.getElementById('Del');
let equalBtn = document.getElementById('=');

buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        let value = e.target.innerText;
        
        // Clear all (AC)
        if (value === 'Ac') {
            input.value = '';
        }
        // Delete last character (DEL)
        else if (value === 'Del') {
            input.value = input.value.toString().slice(0, -1);
        }
        // Calculate result (=)
        else if (value === '=') {
            try {
                // Replace % with /100 for percentage calculation
                let expression = input.value.replace(/%/g, '/100');
                input.value = eval(expression);
            } catch (error) {
                input.value = 'Error';
            }
        }
        // For other buttons (numbers and operators)
        else {
            if (input.value === 'Error') {
                input.value = '';
            }
            input.value += value;
        }
    });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    let key = e.key;
    
    if ((key >= '0' && key <= '9') || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
        if (input.value === 'Error') {
            input.value = '';
        }
        input.value += key;
    }
    else if (key === 'Enter') {
        try {
            let expression = input.value.replace(/%/g, '/100');
            input.value = eval(expression);
        } catch (error) {
            input.value = 'Error';
        }
    }
    else if (key === 'Backspace') {
        input.value = input.value.toString().slice(0, -1);
    }
    else if (key === 'Escape') {
        input.value = '';
    }
});

