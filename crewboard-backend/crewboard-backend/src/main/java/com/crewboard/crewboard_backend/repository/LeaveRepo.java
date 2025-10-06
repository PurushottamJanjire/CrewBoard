package com.crewboard.crewboard_backend.repository;

import com.crewboard.crewboard_backend.entity.Leave;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LeaveRepo extends JpaRepository<Leave,Integer> {
}
