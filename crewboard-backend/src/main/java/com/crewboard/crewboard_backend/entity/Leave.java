package com.crewboard.crewboard_backend.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import java.sql.Date;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "leaves_record")
public class Leave {
   @Id
   @GeneratedValue(strategy = GenerationType.IDENTITY)
    int leave_id;
   @Column(name="type")
   String type;
   @Column(name="start_date")
    Date startDate;
   @Column(name="end_Date")
   Date endDate;
   @Column(name="reason")
    String reason;
   @Column(name="status")
    String status="Unchecked";
   @ManyToOne
    @JoinColumn(name="emp_id")
   @OnDelete(action = OnDeleteAction.CASCADE)
    Employee employee;
}
