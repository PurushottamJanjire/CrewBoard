package com.crewboard.crewboard_backend.service;

import com.crewboard.crewboard_backend.entity.Leave;
import com.crewboard.crewboard_backend.repository.LeaveRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class LeaveService {
    @Autowired
   private LeaveRepo leaveRepo;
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

}
