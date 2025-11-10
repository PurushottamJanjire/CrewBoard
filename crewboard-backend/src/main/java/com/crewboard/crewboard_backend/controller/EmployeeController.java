package com.crewboard.crewboard_backend.controller;

import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class EmployeeController {
    @Autowired
    private  EmployeeService employeeService;
    @PostMapping("/employee")
    public String createEmployee(@RequestBody Employee employee) {
        return employeeService.addEmployee(employee);
    }
    @GetMapping("/employee")
    public ResponseEntity<?> getEmployees() {
        return employeeService.getAllEmployees();
    }

    @GetMapping("/emp")
    public ResponseEntity<?> getEmployee() {
        return employeeService.getEmployee();
    }

    @GetMapping("/employee/{id}")
    public ResponseEntity<?> getEmployee(@PathVariable int id) {
        return employeeService.getEmployeeById(id);
    }
    @DeleteMapping("/employee/{id}")
    public ResponseEntity<?> deleteEmployee(@PathVariable int id) {
        return employeeService.deleteEmployee(id);
    }
    @PutMapping("/employee/update/{id}")
    public ResponseEntity<?> updateEmployee(@PathVariable int id, @RequestBody Employee employee) {
        return employeeService.updateEmployee(employee, id);
    }
}
