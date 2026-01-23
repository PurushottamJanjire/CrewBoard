package com.crewboard.crewboard_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class MailService {

    @Autowired
    JavaMailSender mailSender;

    public void sendmail(String email,String fname) {
        SimpleMailMessage msg=new SimpleMailMessage();
        msg.setTo(email);
        msg.setSubject("Birthday Wishes!");
        msg.setText("Wishing you very happy birthday!\n reguards EMS.");
        mailSender.send(msg);

    }
}

