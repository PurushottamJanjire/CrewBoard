package com.crewboard.crewboard_backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.sql.Date;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="payroll")
public class Payroll {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    @Column(name="pay_id")
    int payId;



    @Column(name="payDate")
    Date payDate;
    @Column(name="netSal")
    double netSal;
    @Column(name="payMethod")
    String payMethod;
    @Column(name="accountNo")
    String accountNo;
    @Column(name="remark")
    String remark;
    @ManyToOne
    @JoinColumn(name="id")
    Employee employee;


}
