package com.deep.backend.example.attendance.controller;

import com.deep.backend.example.attendance.repository.AttendanceRepository;
import com.deep.backend.example.attendance.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    @Autowired
    private StudentRepository studentRepo;

    @Autowired
    private AttendanceRepository attendanceRepo;

    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        Map<String, Long> stats = new HashMap<>();

        long totalStudents = studentRepo.count();
        long presentToday = attendanceRepo.countByDateAndStatus(LocalDate.now(), "Present");
        long absentToday = attendanceRepo.countByDateAndStatus(LocalDate.now(), "Absent");

        System.out.println("Total: " + totalStudents +
                ", Present: " + presentToday +
                ", Absent: " + absentToday);


        stats.put("totalStudents", totalStudents);
        stats.put("presentToday", presentToday);
        stats.put("absentToday", absentToday);

        return stats;
    }
}
