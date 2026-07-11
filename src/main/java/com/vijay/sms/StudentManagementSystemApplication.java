package com.vijay.sms;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the Student Management System application.
 * Starts an embedded Tomcat server and serves both the REST API
 * (under /api/students) and the static frontend (HTML/CSS/JS).
 */
@SpringBootApplication
public class StudentManagementSystemApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentManagementSystemApplication.class, args);
    }
}
