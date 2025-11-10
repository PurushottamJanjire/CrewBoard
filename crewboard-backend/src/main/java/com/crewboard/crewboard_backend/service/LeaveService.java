package com.crewboard.crewboard_backend.service;

import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.Leave;
import com.crewboard.crewboard_backend.repository.EmployeeRepo;
import com.crewboard.crewboard_backend.repository.LeaveRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class LeaveService {
    @Autowired
   private LeaveRepo leaveRepo;
    @Autowired
    EmployeeRepo employeeRepo;
    public ResponseEntity<?> addLeave(Leave leave){
        leaveRepo.save(leave);
        return new ResponseEntity<>(leave, HttpStatus.CREATED);
    }

    public ResponseEntity<?> updateLeave(int leaveId, String status){
        Leave leave = leaveRepo.findById(leaveId).get();
        leave.setStatus(status);
        leaveRepo.save(leave);
        return new ResponseEntity<>(leave, HttpStatus.CREATED);
    }


    public ResponseEntity<?> getLeaves(int userId){
       List<Leave> allLeaves= leaveRepo.findAll();
       List<Leave> newList=new ArrayList<>();
       for(Leave leave : allLeaves){
           if(leave.getEmployee().getUser().getId()==userId){
               newList.add(leave);
           }
       }
       return new ResponseEntity<>(newList, HttpStatus.OK);

    }

    public ResponseEntity<?> getEmpLeaves() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        Employee e= employeeRepo.findByName(username);
        List<Leave> allLeaves= leaveRepo.findAll();
        if(allLeaves.size()==0){
            return new ResponseEntity<>("No applied leaves.",HttpStatus.NOT_FOUND);
        }
        for(Leave leave : allLeaves){
            if(leave.getEmployee().getId()!=e.getId()){
                allLeaves.remove(leave);
            }
        }
        return new ResponseEntity<>(allLeaves, HttpStatus.OK);
    }
}
