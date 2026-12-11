package com.carbontrack.controller;

import com.carbontrack.dto.AdminDtos.AdminUserView;
import com.carbontrack.dto.AdminDtos.UpdateRoleRequest;
import com.carbontrack.dto.ChallengeDtos.AdminChallengeView;
import com.carbontrack.dto.ChallengeDtos.CreateChallengeRequest;
import com.carbontrack.dto.ChallengeDtos.Participant;
import com.carbontrack.service.AdminService;
import com.carbontrack.service.ChallengeService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;
    private final ChallengeService challengeService;

    public AdminController(AdminService adminService, ChallengeService challengeService) {
        this.adminService = adminService;
        this.challengeService = challengeService;
    }

    @GetMapping("/users")
    public List<AdminUserView> listUsers() {
        return adminService.listUsers();
    }

    @PutMapping("/users/{id}/role")
    public AdminUserView changeRole(@AuthenticationPrincipal String callerId,
                                    @PathVariable String id,
                                    @Valid @RequestBody UpdateRoleRequest request) {
        return adminService.changeRole(callerId, id, request.role());
    }

    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@AuthenticationPrincipal String callerId,
                                           @PathVariable String id) {
        adminService.deleteUser(callerId, id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/challenges")
    public List<AdminChallengeView> listChallenges() {
        return challengeService.listAll();
    }

    @PostMapping("/challenges")
    public AdminChallengeView createChallenge(@Valid @RequestBody CreateChallengeRequest request) {
        return challengeService.create(request);
    }

    @GetMapping("/challenges/{id}/participants")
    public List<Participant> challengeParticipants(@PathVariable String id) {
        return challengeService.participants(id);
    }

    @DeleteMapping("/challenges/{id}")
    public ResponseEntity<Void> deleteChallenge(@PathVariable String id) {
        challengeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
