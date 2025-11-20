package com.deep.backend.example.attendance.service;

import com.deep.backend.example.attendance.model.Attendance;
import com.deep.backend.example.attendance.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class AttendanceService {
    private final AttendanceRepository repo;

    public AttendanceService(AttendanceRepository repo) {
        this.repo = repo;
    }

    public List<Attendance> getAllAttendance() { return repo.findAll(); }
    public Attendance markAttendance(Attendance attendance) {
        attendance.setDate(LocalDate.now());
        return repo.save(attendance);
    }

    public List<Attendance> getAttendanceByDate(LocalDate date) {
        return repo.findByDate(date);
    }
}
