package com.crewboard.crewboard_backend.entity;
import com.crewboard.crewboard_backend.repository.EmployeeRepo;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import java.sql.Date;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="employees")
public class Employee  {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private int id;
    @Column(name = "username")
    private String name;
    @Column(name = "first_name")
    private String fname;
    @Column(name = "last_name")
    private String lname;
    @Column(name = "email")
    private String email;
    @Column(name = "department")
    private String department;
    @Column(name = "salary")
    private double salary;
    @Column(name = "date_of_join")
    private Date date_of_join;
    @Column(name = "phone")
    private String phone;
    @Column(name="dob")
    private LocalDate dob;
    @Column(name = "address")
    private String address;

    @Column(name = "pan_no")
    private String pan;
    @Column(name="ifsc_no")
    private String ifsc;
    @Column(name = "account_no")
    private String acno;

    @ManyToOne
    @JoinColumn(name="user_id")
    @OnDelete(action = OnDeleteAction.CASCADE)
    User user;


}



