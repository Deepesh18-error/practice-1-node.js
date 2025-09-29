// Import the built-in 'readline' module to handle user input from the command line.
const readline = require('readline');

// Create an interface for reading from standard input (stdin) and writing to standard output (stdout).
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Initialize an in-memory array with some sample employee data.
// Each employee is an object with a 'name' and 'id'.
let employees = [
  { name: 'Alice', id: 'E101' },
  { name: 'Bob', id: 'E102' },
  { name: 'Charlie', id: 'E103' },
];

/**
 * Displays the main menu options to the user.
 */
function displayMenu() {
  console.log('\nEmployee Management System');
  console.log('1. Add Employee');
  console.log('2. List Employees');
  console.log('3. Remove Employee');
  console.log('4. Exit');
}

/**
 * Lists all employees currently in the 'employees' array.
 */
function listEmployees() {
  console.log('\nEmployee List:');
  if (employees.length === 0) {
    console.log('No employees found.');
  } else {
    employees.forEach((employee, index) => {
      console.log(`${index + 1}. Name: ${employee.name}, ID: ${employee.id}`);
    });
  }
  // After listing, show the main menu again.
  showMenu();
}

/**
 * Prompts the user for a new employee's name and ID, then adds them to the array.
 */
function addEmployee() {
  rl.question('Enter employee name: ', (name) => {
    rl.question('Enter employee ID: ', (id) => {
      // Create a new employee object and add it to the array.
      employees.push({ name, id });
      console.log(`Employee ${name} (ID: ${id}) added successfully.`);
      // After adding, show the main menu again.
      showMenu();
    });
  });
}

/**
 * Prompts the user for an employee ID to remove and removes the corresponding employee.
 */
function removeEmployee() {
  rl.question('Enter employee ID to remove: ', (id) => {
    // Find the index of the employee with the matching ID.
    const index = employees.findIndex((emp) => emp.id === id);

    if (index !== -1) {
      // Use splice to remove the employee from the array and get the removed item.
      const removedEmployee = employees.splice(index, 1)[0];
      console.log(`Employee ${removedEmployee.name} (ID: ${removedEmployee.id}) removed successfully.`);
    } else {
      console.log(`Employee with ID ${id} not found.`);
    }
    // After attempting removal, show the main menu again.
    showMenu();
  });
}

/**
 * Closes the application.
 */
function exitApp() {
  console.log('Exiting the application.');
  // Close the readline interface, which allows the Node.js process to terminate.
  rl.close();
}

/**
 * The main function that drives the application menu and user choice handling.
 */
function showMenu() {
  displayMenu();
  rl.question('\nEnter your choice: ', (choice) => {
    // Use a switch statement to handle the user's choice.
    switch (choice.trim()) {
      case '1':
        addEmployee();
        break;
      case '2':
        listEmployees();
        break;
      case '3':
        removeEmployee();
        break;
      case '4':
        exitApp();
        break;
      default:
        console.log('Invalid choice. Please enter a number between 1 and 4.');
        // If the choice is invalid, show the menu again.
        showMenu();
        break;
    }
  });
}

// Start the application by calling showMenu for the first time.
showMenu();
