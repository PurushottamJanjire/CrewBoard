package com.crewboard.crewboard_backend.service;


import java.time.LocalDate;
import java.util.List;

import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.repository.EmployeeRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;



@Service
public class BirthdayMailSender {

    @Autowired
    MailService mailService;

    @Autowired
    EmployeeRepo empRepo;

    @Scheduled(cron = "0 0 08 * * ?")
    public void autoSendMail() {
        List<Employee> employees=empRepo.findAll();
        LocalDate today = LocalDate.now();
        for(Employee emp: employees) {
            if(emp.getDob()!=null && emp.getDob().getMonth() == today.getMonth() &&
                    emp.getDob().getDayOfMonth() == today.getDayOfMonth()) {

                mailService.sendmail(emp.getEmail(), emp.getName());
            }

        }
    }
}