package com.deep.backend.example.attendance.controller;

import com.deep.backend.example.attendance.model.Student;
import com.deep.backend.example.attendance.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:3000") // React Vite port
public class StudentController {
    private final StudentService service;

    public StudentController(StudentService service) { this.service = service; }

    @GetMapping
    public List<Student> getAllStudents() { return service.getAllStudents(); }

    @PostMapping
    public Student addStudent(@RequestBody Student student) { return service.addStudent(student); }
}