package com.crewboard.crewboard_backend.controller;

import com.crewboard.crewboard_backend.entity.Payroll;
import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.UserRepository;
import com.crewboard.crewboard_backend.service.PayrollService;
import com.crewboard.crewboard_backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/user")
public class PayrollController {
    @Autowired
    private PayrollService payrollService;
    @Autowired
    private UserRepository userRepository;
    @GetMapping("/all-pays")
   public ResponseEntity<?> getAllPayrolls() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String name = authentication.getName();
        User user=userRepository.findByUsername(name);
        return payrollService.getAll(user);
    }

    @PostMapping("/create")
   public ResponseEntity<?> createPayroll(@RequestBody Payroll payroll){
        return payrollService.createPayroll(payroll);
    }
    @GetMapping("/pay-detail/{id}")
   public ResponseEntity<?> getPayrollDetail(@PathVariable("id") int id){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String name = authentication.getName();
        User user=userRepository.findByUsername(name);
        return payrollService.findById(id,user);
    }
}
