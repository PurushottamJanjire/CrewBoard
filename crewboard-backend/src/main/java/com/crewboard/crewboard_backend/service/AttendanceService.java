package com.crewboard.crewboard_backend.service;

import com.crewboard.crewboard_backend.entity.Attendance;
import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.AttendanceRepo;
import com.crewboard.crewboard_backend.repository.EmployeeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;



@Service
public class AttendanceService {
    @Autowired
    private AttendanceRepo attendanceRepo;
    @Autowired
    private EmployeeRepo empRepo;

    public ResponseEntity<?> getAttendanceById(Integer id) {
    Attendance attendance = attendanceRepo.findByEmployeeIdAndDate(id,LocalDate.now());
    if(attendance!=null){
    return new ResponseEntity<>(true, HttpStatus.OK);
    }else{
        return new ResponseEntity<>(false,HttpStatus.OK);
    }
    }
    public ResponseEntity<?> getAttendanceDetailsById(Integer id) {
        Attendance attendance = attendanceRepo.findByEmployeeIdAndDate(id,LocalDate.now());
        if(attendance!=null){
            return new ResponseEntity<>(attendance, HttpStatus.OK);
        }else{
            return new ResponseEntity<>(new Attendance(),HttpStatus.OK);
        }
    }

public ResponseEntity<?> addAttendance(Employee emp){
        Attendance attendance ;
        attendance=attendanceRepo.findByEmployeeIdAndDate(emp.getId(),LocalDate.now());
        if(attendance!=null){
            return new ResponseEntity<>(false,HttpStatus.OK);
        }

        attendance=new Attendance();
        attendance.setDate(LocalDate.now());
        attendance.setStatus("Present");
        attendance.setCheckInTime(LocalTime.now());
    attendance.setEmployee(emp);
    attendanceRepo.save(attendance);
       return new ResponseEntity<>(true, HttpStatus.OK);
}


    public ResponseEntity<?> getAttendanceCnt(User user) {

        List<Attendance> attendance = attendanceRepo.findByDateAndEmployee_UserId(LocalDate.now(),user.getId());
        int present=0,absent=0,onLeave=0;
        if(attendance.isEmpty()){        return new ResponseEntity<>( Map.of("Present",present,"Absent",absent,"OnLeave",onLeave),HttpStatus.OK);
        }
        for(Attendance a:attendance) {
            if (a.getEmployee().getUser().getId()==user.getId()) {
                if (a.getStatus().equals("OnLeave"))
                    onLeave++;
                else if (a.getStatus().equals("Present"))
                    present++;
                else
                    absent++;
            }
        }

        return new ResponseEntity<>( Map.of("Present",present,"Absent",(absent),"OnLeave",onLeave),HttpStatus.OK);
    }

    public ResponseEntity<?> checkoutAttendance(Employee emp) {
        Attendance attendance = attendanceRepo.findByEmployeeIdAndDate(emp.getId(),LocalDate.now());
        if(attendance!=null){
            attendance.setCheckOutTime(LocalTime.now());
            attendanceRepo.save(attendance);
            return new ResponseEntity<>(HttpStatus.OK);
        }
        else {
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
        }
    }

    public ResponseEntity<?> getAttendanceSummary(String name) {

        Employee e=empRepo.findByName(name);
        LocalDate start = LocalDate.now().withDayOfMonth(1);
        LocalDate end = LocalDate.now().withDayOfMonth(LocalDate.now().lengthOfMonth());
        List<Attendance> records = attendanceRepo.findByEmployeeIdAndDateBetween(e.getId(), start, end);
        if(records.isEmpty()){
            return new ResponseEntity<>("""
                    {"present":0,"absent":0,"onLeave":0}""",HttpStatus.OK);
        }else{
            int present=0,absent=0,onLeave=0;
            for(Attendance a:records){
                if(a.getStatus().equals("Present"))
                    present++;
                else if(a.getStatus().equals("Absent"))
                    absent++;
                else
                    onLeave++;
            }
            return new ResponseEntity<>(Map.of("present",present,"absent",absent,"onLeave",onLeave),HttpStatus.OK);
        }

    }
}
