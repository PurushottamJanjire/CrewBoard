package com.crewboard.crewboard_backend.repository;

import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.Payroll;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PayRollRepo extends JpaRepository<Payroll,Integer> {
    public List<Payroll> findByEmployee(Employee employee);

    void deleteAllByEmployeeId(int id);
}

