package com.deep.backend.example.attendance.controller;

import com.deep.backend.example.attendance.model.Attendance;
import com.deep.backend.example.attendance.model.Student;
import com.deep.backend.example.attendance.service.AttendanceService;
import com.deep.backend.example.attendance.service.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "http://localhost:3000") // React Vite port
public class AttendanceController {
    private final AttendanceService service;

    public AttendanceController(AttendanceService service) { this.service = service; }

    @GetMapping
    public List<Attendance> getAllAttendance() { return service.getAllAttendance(); }

    @PostMapping
    public Attendance markAttendance(@RequestBody Attendance attendance) { return service.markAttendance(attendance); }
}
