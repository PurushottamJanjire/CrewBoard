package com.crewboard.crewboard_backend.service;

import com.crewboard.crewboard_backend.entity.Attendance;
import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.Leave;
import com.crewboard.crewboard_backend.repository.AttendanceRepo;
import com.crewboard.crewboard_backend.repository.EmployeeRepo;
import com.crewboard.crewboard_backend.repository.LeaveRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Map;

@Service
public class LeaveService {
    @Autowired
   private LeaveRepo leaveRepo;
    @Autowired
    EmployeeRepo employeeRepo;
    @Autowired
    private AttendanceRepo attendanceRepo;
    public ResponseEntity<?> addLeave(Leave leave){
        leaveRepo.save(leave);
        return new ResponseEntity<>(leave, HttpStatus.CREATED);
    }

    public ResponseEntity<?> updateLeave(int leaveId, String status){
        Leave leave = leaveRepo.findById(leaveId).get();
        leave.setStatus(status);
        leaveRepo.save(leave);
        if(status.equals("Approved")){
            Employee e= leave.getEmployee();
            for (LocalDate date = leave.getStartDate().toLocalDate(); !date.isAfter(leave.getEndDate().toLocalDate()); date = date.plusDays(1)) {
                Attendance attendance = new Attendance();
                attendance.setDate(date);
                attendance.setEmployee(e);
                attendance.setCheckOutTime(null);
                attendance.setCheckInTime(null);
                attendance.setStatus("OnLeave");
                attendanceRepo.save(attendance);
            }
        }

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
            return new ResponseEntity<>("No applied leaves.",HttpStatus.OK);
        }
        for(Leave leave : allLeaves){
            if(leave.getEmployee().getId()!=e.getId()){
                allLeaves.remove(leave);
            }
        }
        return new ResponseEntity<>(allLeaves, HttpStatus.OK);
    }

    public ResponseEntity<?> leaveSummary(String name){
        Employee e=employeeRepo.findByName(name);
        LocalDate start = LocalDate.now().withDayOfMonth(1);
        LocalDate end = LocalDate.now().withDayOfMonth(LocalDate.now().lengthOfMonth());
        List<Leave> records = leaveRepo.findByEmployeeIdAndStartDateBetween(e.getId(), start, end);
        if(records.size()==0){
            return new ResponseEntity<>(Map.of("LeavesTaken",0,"Paid",0,"Casual",0,"applied",0),HttpStatus.OK);
        }else{
            int ttl=0,paid=0,casual=0,applied=0;
            for(Leave leave : records){
                if(leave.getType().equals("Paid") && leave.getStatus().equals("Approved")){
                    if(leave.getStartDate().equals(leave.getEndDate())){
                    ttl++;
                    paid++;
                    }else{
                     long diff= ChronoUnit.DAYS.between(leave.getStartDate().toLocalDate(),leave.getEndDate().toLocalDate());
                     ttl+= (int) diff;
                     paid+= (int) diff;
                    }
                }else if(leave.getType().equals("Casual") && leave.getStatus().equals("Approved")){
                    if(leave.getStartDate().equals(leave.getEndDate())){
                        ttl++;
                        casual++;
                    }else{
                        long diff= ChronoUnit.DAYS.between(leave.getStartDate().toLocalDate(),leave.getEndDate().toLocalDate());
                        ttl+= (int) diff;
                        casual+= (int) diff;
                    }
                }else{
                    applied++;
                }
            }
            return new ResponseEntity<>(Map.of("LeavesTaken",ttl,"Paid",paid,"Casual",casual,"applied",applied), HttpStatus.OK);
        }

    }
}
