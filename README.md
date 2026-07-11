# Student Management System

A full-stack Student Management System built with **Java (Spring Boot)**, **MySQL**, and a **HTML/CSS/JavaScript** frontend. Supports full CRUD (Create, Read, Update, Delete) operations on student records, plus search by name and filter by course.

## Tech Stack

- **Backend:** Java 17, Spring Boot 3, Spring Data JPA, Hibernate
- **Database:** MySQL
- **Frontend:** HTML5, CSS3, vanilla JavaScript (Fetch API)
- **Build tool:** Maven

## Features

- Add, view, edit, and delete student records
- Fields: Name, Email, Course, Semester, CGPA, Phone
- Server-side validation (e.g. valid email, CGPA between 0–10, semester between 1–8)
- Duplicate email prevention
- Search students by name (live search)
- Filter students by course (API endpoint)
- Clean REST API with proper HTTP status codes and JSON error responses
- Responsive frontend UI, no external frontend framework needed

## Project Structure

```
student-management-system/
├── pom.xml
├── README.md
└── src/main/
    ├── java/com/vijay/sms/
    │   ├── StudentManagementSystemApplication.java   # main entry point
    │   ├── model/Student.java                        # entity / table mapping
    │   ├── repository/StudentRepository.java         # data access layer
    │   ├── service/StudentService.java                # business logic
    │   ├── controller/StudentController.java          # REST API endpoints
    │   └── config/GlobalExceptionHandler.java          # clean error responses
    └── resources/
        ├── application.properties                     # DB config
        └── static/
            ├── index.html
            ├── css/style.css
            └── js/script.js
```

## Setup & Run Instructions

### 1. Prerequisites
- Java 17+ installed
- Maven installed (or use an IDE like IntelliJ IDEA that bundles it)
- MySQL server running locally

### 2. Create the database
```sql
CREATE DATABASE student_management_db;
```
(You don't need to create the `students` table manually — Hibernate creates/updates it automatically on startup because of `spring.jpa.hibernate.ddl-auto=update`.)

### 3. Configure your database credentials
Open `src/main/resources/application.properties` and update:
```properties
spring.datasource.username=root
spring.datasource.password=your_mysql_password
```

### 4. Run the application
From the project root:
```bash
mvn spring-boot:run
```
Or build a jar and run it:
```bash
mvn clean package
java -jar target/student-management-system.jar
```

### 5. Open the app
Visit **http://localhost:8080** in your browser — the frontend and API are served from the same Spring Boot app.

## REST API Endpoints

| Method | Endpoint                          | Description                     |
|--------|------------------------------------|----------------------------------|
| GET    | `/api/students`                    | Get all students                |
| GET    | `/api/students/{id}`               | Get a student by ID             |
| POST   | `/api/students`                    | Create a new student            |
| PUT    | `/api/students/{id}`               | Update an existing student      |
| DELETE | `/api/students/{id}`               | Delete a student                |
| GET    | `/api/students/search?name=xyz`    | Search students by name         |
| GET    | `/api/students/course/{course}`    | Get students by course          |

### Example: Create a student (POST /api/students)
```json
{
  "name": "Vijay M",
  "email": "vijay@example.com",
  "course": "Information Science Engineering",
  "semester": 6,
  "cgpa": 7.8,
  "phone": "8310238253"
}
```

## Possible Future Enhancements
- Add authentication (Spring Security) for admin-only access
- Add pagination for large student lists
- Add attendance and marks modules
- Export student list to PDF/Excel

## Author
Vijay M — [github.com/VijayM290](https://github.com/VijayM290)
