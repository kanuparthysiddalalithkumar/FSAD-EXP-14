package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/user")
@CrossOrigin
public class UserController {

  Map<String, User> users = new HashMap<>();

  @PostMapping
  public User register(@RequestBody User user) {
    users.put(user.username, user);
    return user;
  }

  @GetMapping("/{username}")
  public User getUser(@PathVariable String username) {
    return users.get(username);
  }
}