package com.skillswap.skillswap;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SkillSwapController {

    // Home Page
    @GetMapping("/")
    public String home() {
        return "index";
    }

    // Explore Skills Page
    @GetMapping("/explore")
    public String explore() {
        return "explore";
    }

    // Login Page
    @GetMapping("/login")
    public String login() {
        return "login";
    }

    // Registration Page
    @GetMapping("/register")
    public String register() {
        return "register";
    }

    // Teach a Skill Page
    @GetMapping("/teach")
    public String teach() {
        return "teach";
    }

    // Learn a Skill Page
    @GetMapping("/learn")
    public String learn() {
        return "learn";
    }

}