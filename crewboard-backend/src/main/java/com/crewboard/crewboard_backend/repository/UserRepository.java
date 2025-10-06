package com.crewboard.crewboard_backend.repository;

import com.crewboard.crewboard_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User,Integer> {


    User findByUsername(String username);
}
