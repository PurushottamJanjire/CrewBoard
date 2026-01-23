package com.crewboard.crewboard_backend.repository;

import com.crewboard.crewboard_backend.entity.Leave;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface LeaveRepo extends JpaRepository<Leave,Integer> {
    List<Leave> findByEmployeeIdAndStartDateBetween(int id, LocalDate start, LocalDate end);

    void deleteAllByEmployeeId(int id);
}
