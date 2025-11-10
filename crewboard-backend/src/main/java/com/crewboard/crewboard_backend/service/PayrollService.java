package com.crewboard.crewboard_backend.service;

import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.Payroll;
import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.EmployeeRepo;
import com.crewboard.crewboard_backend.repository.PayRollRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;


import java.sql.Date;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class PayrollService {

    @Autowired
    private PayRollRepo payrollRepo;
    @Autowired
    private EmployeeRepo employeeRepo;

    public ResponseEntity<?> findById(Integer id,User user){
        Optional<Payroll> payroll = payrollRepo.findById(id);
        if(payroll.isPresent() && payroll.get().getEmployee().getUser().getId()==user.getId()){
            return new ResponseEntity<>(payroll.get(), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    public  ResponseEntity<?> createPayroll( Payroll payroll,User user){
        int eid=(int)payroll.getEmployee().getId();
Optional<Employee> employee=employeeRepo.findById(eid);
if(employee.isPresent() && employee.get().getUser().getId()==user.getId()){
    payroll.setEmployee(employee.get());
    payroll.setPayDate(Date.valueOf(LocalDate.now()));
}else{
    return new ResponseEntity<>("Employee not found!",HttpStatus.NOT_FOUND);
}
        payrollRepo.save(payroll);
        return new ResponseEntity<>(" Payroll Added", HttpStatus.OK);
    }
    public ResponseEntity<?> getAll(User user){
        List<Payroll> result=payrollRepo.findAll();
        for(Payroll payroll:result){
            if(payroll.getEmployee().getUser().getId()!=user.getId()){
                result.remove(payroll);
            }
        }
        if(result.isEmpty()){
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
        return new ResponseEntity<>(result , HttpStatus.OK);
    }

    public ResponseEntity<?> getPays(String name) {
        Employee employee=employeeRepo.findByName(name);
       return new ResponseEntity<>( payrollRepo.findByEmployee(employee),HttpStatus.OK);
    }
}
