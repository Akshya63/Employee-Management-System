# This project implements a complete solution for managing Departments and Employees, following a clear one-to-many relationship where each department can contain multiple employees. 
# The backend is designed around a clean REST API architecture, enforcing key validations such as required fields, unique employee email addresses, and positive numeric values for budgets and salaries.
# The association is handled by storing the department reference inside each employee record, ensuring efficient filtering and cascading deletion when departments are removed.
# On the frontend, React and Tailwind CSS provide a simple, responsive interface that reflects the structure of the data and the constraints enforced by the API.

# The key design choice was to keep the system modular and easy to run: the backend handles all business logic and database operations, while the frontend focuses on user interaction and validation feedback.
# Each page (departments list, department details, employees, and the employee form) is structured to make the relationships intuitively visible. 
# The application ensures consistency between the UI and the backend by using the same data schema and validation rules throughout.

## How to Set Up and Run the Project Locally

# To run the project locally, install Node.js and MongoDB. Then open the backend folder, create a .env file containing PORT=5000 and a valid MONGO_URI, run npm install, and start the server with npm run dev. 
# Next, open the frontend folder, create a .env file with VITE_API_URL=http://localhost:5000/api, run npm install, and start the interface with npm run dev. 
# Once both services are running, you can open the frontend in your browser to access the complete Department–Employee management workflow.
