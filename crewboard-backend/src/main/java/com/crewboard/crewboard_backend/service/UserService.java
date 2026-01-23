package com.crewboard.crewboard_backend.service;


import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    public ResponseEntity<?> createUser(User user) {
        System.out.println("in repo before saving user");
        if(userRepository.findByUsername(user.getUsername())!=null) {
            return new ResponseEntity<>("User already exists", HttpStatus.CONFLICT);
        }
        userRepository.save(user);
        System.out.println("Saved user");
         return new ResponseEntity<>("User created", HttpStatus.CREATED);
    }
    public String deleteUser(int id) {
        userRepository.deleteById(id);
        return "User deleted";
    }
    public List<User> getAllUsers() {

        return userRepository.findAll();

    }


}
