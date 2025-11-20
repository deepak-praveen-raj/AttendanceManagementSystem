package com.deep.backend.example.attendance.service;

import com.deep.backend.example.attendance.model.Student;
import com.deep.backend.example.attendance.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {
    private final StudentRepository repo;

    public StudentService(StudentRepository repo) {
        this.repo = repo;
    }

    public List<Student> getAllStudents() { return repo.findAll(); }
    public Student addStudent(Student student) { return repo.save(student); }
}
