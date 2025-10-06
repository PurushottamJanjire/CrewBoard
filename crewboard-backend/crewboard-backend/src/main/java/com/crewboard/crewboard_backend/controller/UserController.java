package com.crewboard.crewboard_backend.controller;

import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;
    @Autowired
    private UserDetailsService userDetailsService;

    @GetMapping
    public List<User> getAllUsers(){
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        UserDetails userInDB=userDetailsService.loadUserByUsername(username);
        return userService.getAllUsers();
    }

    @DeleteMapping("/{id}")
    public String deleteUser(@RequestParam int id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        UserDetails userInDB=userDetailsService.loadUserByUsername(username);
        return userService.deleteUser(id);

    }
}
