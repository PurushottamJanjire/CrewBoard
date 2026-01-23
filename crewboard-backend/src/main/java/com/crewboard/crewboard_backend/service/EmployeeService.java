package com.crewboard.crewboard_backend.service;

import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.*;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.sql.Date;
import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private EmployeeRepo employeeRepo;
    @Autowired
    private AttendanceRepo attendanceRepo;
    @Autowired
    private PayRollRepo payRollRepo;
    @Autowired
    private LeaveRepo leaveRepo;

    public String addEmployee(Employee employee) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username =authentication.getName();
        User user=userRepository.findByUsername(username);
        employee.setUser(user);
        User u=new User();
       if(userRepository.findByUsername(employee.getName())!=null) {
           return "User already exists";
       };
        u.setUsername(employee.getName());
        PasswordEncoder passwordEncoder=new BCryptPasswordEncoder();
        u.setPassword(passwordEncoder.encode(employee.getName()));
        u.setRole("EMPLOYEE");
        userRepository.save(u);

        employee.setDate_of_join(Date.valueOf(employee.getDate_of_join().toLocalDate()));
        employeeRepo.save(employee);
        return "Added Employee Successfully!";
    }

    public ResponseEntity<?> getAllEmployees() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username =authentication.getName();
        User user=userRepository.findByUsername(username);
      List<Employee> allEmployees= employeeRepo.findAll();
      List<Employee> employee=new ArrayList<>();
      for(Employee e:allEmployees){
            if(e.getUser().getId()==user.getId()){
                employee.add(e);
            }
      }
      if(employee.isEmpty()){
          return new ResponseEntity<>(null,HttpStatus.OK);
      }
      return new ResponseEntity<>(employee,HttpStatus.OK);
    }

    public ResponseEntity<?> getEmployee() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username =authentication.getName();
        Employee user=employeeRepo.findByName(username);

        if(user.getName()!=null){
            return new ResponseEntity<>(user,HttpStatus.OK);
        }
        return new ResponseEntity<>("No Employees Exists!",HttpStatus.OK);
    }


    public ResponseEntity<?> getEmployeeById(int id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username =authentication.getName();
        User user=userRepository.findByUsername(username);
       Optional result=employeeRepo.findById(id);
       if(result.isPresent()){
           Employee employee=(Employee)result.get();
           if(employee.getUser().getId()==user.getId()){
              return new ResponseEntity<>(employee, HttpStatus.OK);
           }
       }
        return new ResponseEntity<>("User Not found!",HttpStatus.OK);
    }
    @Transactional
    public ResponseEntity<?> deleteEmployee(int id) {
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String username =authentication.getName();
        User user=userRepository.findByUsername(username);
        int uid=user.getId();
        Optional<Employee> result=employeeRepo.findById(id);
        if(result.isPresent()){
            Employee employee=result.get();
            if(employee.getUser().getId()==uid){
                employeeRepo.deleteById(id);

                return new ResponseEntity("Employee Deleted Successfuly!",HttpStatus.OK);
            }
        }

        return new ResponseEntity("No employee found with id:"+id,HttpStatus.OK);
    }


    public ResponseEntity<?> updateEmployee(Employee newEmployee,int id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String user=authentication.getName();
       Optional<Employee> result=employeeRepo.findById(id);
       if(result.isPresent()){
           Employee old=result.get();
           if(userRepository.findByUsername(user).getId()==id || old.getUser().getId()==id){
               old.setName(newEmployee.getName());
               old.setEmail(newEmployee.getEmail());;
               old.setAddress(newEmployee.getAddress());
               old.setDepartment(newEmployee.getDepartment());
               old.setDate_of_join((Date)newEmployee.getDate_of_join());
               old.setPhone(newEmployee.getPhone());
               old.setSalary(newEmployee.getSalary());
               employeeRepo.save(old);
               return  new ResponseEntity<>("Employee Updated Successfully!",HttpStatus.OK);
           }

       }
       return new ResponseEntity<>("No employee found with id:"+id,HttpStatus.OK);



    }

}
