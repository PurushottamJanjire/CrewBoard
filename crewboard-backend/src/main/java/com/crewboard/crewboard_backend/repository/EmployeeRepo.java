package com.crewboard.crewboard_backend.repository;

import com.crewboard.crewboard_backend.entity.Employee;
import com.crewboard.crewboard_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;


public interface EmployeeRepo extends JpaRepository<Employee, Integer> {
  public  Employee findByName(String username);

}
