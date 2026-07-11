package com.vijay.sms.repository;

import com.vijay.sms.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository for Student entity. Spring Data JPA auto-generates the
 * implementation for standard CRUD methods (save, findById, findAll,
 * deleteById, etc.) and for the custom finder methods declared below.
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    // Custom query: find students by course (case-insensitive)
    List<Student> findByCourseIgnoreCase(String course);

    // Custom query: search students by name containing a keyword
    List<Student> findByNameContainingIgnoreCase(String keyword);

    // Custom query: check if a student with this email already exists
    Optional<Student> findByEmail(String email);
}
