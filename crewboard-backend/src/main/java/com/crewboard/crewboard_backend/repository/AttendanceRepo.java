package com.crewboard.crewboard_backend.repository;

import com.crewboard.crewboard_backend.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepo extends JpaRepository<Attendance, Integer> {
    public Attendance findByEmployeeIdAndDate(Integer id,LocalDate date);

    public List<Attendance> findByDateAndEmployee_UserId(LocalDate date, Integer userId);
    List<Attendance> findByEmployeeIdAndDateBetween(int employeeId, LocalDate startDate, LocalDate endDate);

    void deleteAllByEmployeeId(int id);
}
