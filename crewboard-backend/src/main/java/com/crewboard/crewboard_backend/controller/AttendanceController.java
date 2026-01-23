package com.crewboard.crewboard_backend.controller;

import com.crewboard.crewboard_backend.entity.Attendance;
import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.EmployeeRepo;
import com.crewboard.crewboard_backend.repository.UserRepository;
import com.crewboard.crewboard_backend.service.AttendanceService;
import com.crewboard.crewboard_backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;
    @Autowired
    private EmployeeRepo employeeRepo;
    @Autowired
    private UserRepository userRepository;

    @PostMapping("/emp/check-in")
    public ResponseEntity<?> createAttendance() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String name = authentication.getName();
        Employee emp = employeeRepo.findByName(name);
        return attendanceService.addAttendance(emp);
    }
    @PutMapping("/emp/check-out")
    public ResponseEntity<?> updateAttendance() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String name = authentication.getName();
        Employee emp = employeeRepo.findByName(name);
        return attendanceService.checkoutAttendance(emp);
    }

    @GetMapping("/emp/todays-attendance")
    public ResponseEntity<?> getMyAttendanceDetails() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Employee emp=employeeRepo.findByName((String) authentication.getName());
        return attendanceService.getAttendanceDetailsById(emp.getId());
    }

    @GetMapping("/user/present-cnt")
    public ResponseEntity<?> getPresentCount() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String name = authentication.getName();
        User user=userRepository.findByUsername(name);
        return attendanceService.getAttendanceCnt(user);
    }

    @GetMapping("/emp/my-attendance")
    public ResponseEntity<?> getMyAttendance() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Employee emp=employeeRepo.findByName((String) authentication.getName());
        return attendanceService.getAttendanceById(emp.getId());
    }

    @GetMapping("/emp/attendance-summary")
    public ResponseEntity<?> getAttendanceSummary() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String name = authentication.getName();
        return attendanceService.getAttendanceSummary(name);

    }
}
