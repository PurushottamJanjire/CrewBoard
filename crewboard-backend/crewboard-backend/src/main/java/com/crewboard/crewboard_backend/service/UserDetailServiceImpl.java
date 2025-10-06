package com.crewboard.crewboard_backend.service;


import com.crewboard.crewboard_backend.entity.User;
import com.crewboard.crewboard_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class UserDetailServiceImpl implements UserDetailsService {
    @Autowired
    private UserRepository userRepository;

   public User getUserByName(String name){
    return userRepository.findByUsername(name);
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        User user=userRepository.findByUsername(username);
       if(user!=null){
           UserDetails userDetails=org.springframework.security.core.userdetails.User.builder()
                   .username(user.getUsername())
                   .password(user.getPassword())
                   .roles(user.getRole())
                   .build();
           return userDetails;
       }
       throw new UsernameNotFoundException("Username not found");

    }



}
