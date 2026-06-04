# Student Management System

A full-stack Student Management System built using Java, Spring Boot, Hibernate, MySQL, HTML, CSS, and JavaScript.

## Features

* Student Management (Add, Update, Delete, View)
* Teacher Management (Add, Update, Delete, View)
* Responsive User Interface
* MySQL Database Integration
* RESTful Architecture
* Spring Data JPA Repository Support

## Tech Stack

### Backend

* Java 17
* Spring Boot
* Spring Data JPA
* Hibernate

### Database

* MySQL

### Frontend

* HTML5
* CSS3
* JavaScript

### Build Tool

* Maven

### Version Control

* Git
* GitHub

## Project Structure

```text
src
├── main
│   ├── java
│   │   ├── controller
│   │   ├── service
│   │   ├── repository
│   │   └── entity
│   └── resources
│       ├── static
│       └── application.properties
└── test
```

## Getting Started

### Clone Repository

```bash
git clone https://github.com/Prutwi17/student-management-system.git
```

### Configure Database

Create a MySQL database:

```sql
CREATE DATABASE student_management;
```

Update application.properties with your database credentials.

### Run Application

```bash
mvn spring-boot:run
```

Application will start on:

```text
http://localhost:8080
```

## Future Enhancements

* Spring Security Authentication
* Role-Based Access Control
* Dashboard Analytics
* Search and Filtering
* Pagination
* Cloud Deployment
* Docker Support

## Author

Pruthibiraj Swain

Java Full Stack Developer
