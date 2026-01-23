package com.crewboard.crewboard_backend.controller;

import com.crewboard.crewboard_backend.entity.Payroll;
import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.UserRepository;
import com.crewboard.crewboard_backend.service.PayrollService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class PayrollController {
    @Autowired
    private PayrollService payrollService;
    @Autowired
    private UserRepository userRepository;

    @GetMapping("/user/all-pays")
   public ResponseEntity<?> getAllPayrolls() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String name = authentication.getName();
        User user=userRepository.findByUsername(name);
        return payrollService.getAll(user);
    }
@GetMapping("/emp/pay")
public ResponseEntity<?> getPayroll(){
    Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
    String name = authentication.getName();
    return payrollService.getPays(name);

}
    @PostMapping("/user/create-pay")
   public ResponseEntity<?> createPayroll(@RequestBody Payroll payroll){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String name = authentication.getName();
        User user=userRepository.findByUsername(name);
        return payrollService.createPayroll(payroll,user);
    }
    @GetMapping("/user/pay-detail/{id}")
   public ResponseEntity<?> getPayrollDetail(@PathVariable("id") int id){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String name = authentication.getName();
        User user=userRepository.findByUsername(name);
        return payrollService.findById(id,user);
    }

}
