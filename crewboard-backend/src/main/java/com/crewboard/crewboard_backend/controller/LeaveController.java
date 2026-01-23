package com.crewboard.crewboard_backend.controller;

import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.Leave;
import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.EmployeeRepo;
import com.crewboard.crewboard_backend.service.LeaveService;
import com.crewboard.crewboard_backend.service.UserDetailServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.sql.Date;

@RestController
@RequestMapping("/api/leave")
public class LeaveController {
    @Autowired
    private LeaveService leaveService;
    @Autowired
    private UserDetailServiceImpl userDetailsService;
    @Autowired
    private EmployeeRepo employeeRepo;

    @PostMapping("/employee/request")
    public ResponseEntity<?> createLeave(@RequestBody Leave leave){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
   String username = authentication.getName();
       Employee e= employeeRepo.findByName(username);
        leave.setEmployee(e);
        leave.setStartDate(Date.valueOf(leave.getStartDate().toLocalDate()));
        leave.setEndDate(Date.valueOf(leave.getEndDate().toLocalDate()));
        return leaveService.addLeave(leave);
    }
    @GetMapping("/employee/leaves-summary")
    public ResponseEntity<?> getLeavesSummary(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return leaveService.leaveSummary(username);
    }

    @GetMapping("/employee/all-leaves")
    public ResponseEntity<?> getAllEmpLeaves(){
        return leaveService.getEmpLeaves();
    }

    @PutMapping("/user/leave-status")
    public ResponseEntity<?> acceptLeave(@RequestParam int leaveId,@RequestParam String status){
        return leaveService.updateLeave(leaveId,status);
    }


    @GetMapping("/user/get-all-leaves")
    public ResponseEntity<?> getAllLeaves(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        User user=userDetailsService.getUserByName(username);
        return leaveService.getLeaves(user.getId());
    }

}