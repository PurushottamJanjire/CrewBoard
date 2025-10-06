package com.crewboard.crewboard_backend.service;

import com.crewboard.crewboard_backend.entity.Payroll;
import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.PayRollRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;


import java.util.List;
import java.util.Optional;

@Service
public class PayrollService {

    @Autowired
    private PayRollRepo payrollRepo;

    public ResponseEntity<?> findById(Integer id,User user){
        Optional<Payroll> payroll = payrollRepo.findById(id);
        if(payroll.isPresent() && payroll.get().getEmployee().getUser().getId()==user.getId()){
            return new ResponseEntity<>(payroll.get(), HttpStatus.OK);
        }
        return new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    public  ResponseEntity<?> createPayroll( Payroll payroll){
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

}
