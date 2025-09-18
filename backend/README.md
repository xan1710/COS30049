# Backend Application for Web Application Workflow

This backend application is designed to support a web application that processes applicant submissions. It includes functionalities for validating applications, detecting spam, storing valid applications in a database, and providing statistical insights into the application processing.

## Project Structure

- **app/**: Contains the main application code.
  - **main.py**: Entry point for the Flask application.
  - **models/**: Contains machine learning models and validation logic.
    - **spam_detector.py**: Implements spam detection logic.
    - **correctness_checker.py**: Checks the correctness of application data.
  - **database/**: Handles database interactions.
    - **db.py**: Functions for storing and retrieving application data.
  - **api/**: Defines API endpoints for communication with the frontend.
    - **endpoints.py**: API endpoint definitions.
    - **schemas.py**: Data schemas for request and response validation.
  - **utils/**: Utility functions for various tasks.
    - **stats.py**: Functions for calculating application processing statistics.

## Setup Instructions

1. **Clone the Repository**
   ```
   git clone <repository-url>
   cd webapp-workspace/backend
   ```

2. **Install Dependencies**
   It is recommended to use a virtual environment. You can create one using:
   ```
   python -m venv venv
   source venv/bin/activate  # On Windows use `venv\Scripts\activate`
   ```
   Then install the required packages:
   ```
   pip install -r requirements.txt
   ```

3. **Run the Application**
   Start the Flask application:
   ```
   python app/main.py
   ```

4. **Access the API**
   The API will be available at `http://localhost:5000`. You can use tools like Postman or curl to interact with the endpoints.

## Usage

- The backend processes incoming application data from the frontend, validates it, checks for spam, and stores valid applications in the database.
- It also provides endpoints for fetching visualizations and statistics related to the application processing.

## Contributing

Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.