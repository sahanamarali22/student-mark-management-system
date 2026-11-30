package com.studentmarks.controller;

import java.net.URI;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.studentmarks.entity.StudentMark;
import com.studentmarks.service.MarkService;

@RestController
@RequestMapping("/api/v1/marks")
public class MarkController {
    private final MarkService service;
    public MarkController(MarkService service) { this.service = service; }

    @PostMapping
    public ResponseEntity<StudentMark> addMark(@Valid @RequestBody StudentMark mark) {
        StudentMark saved = service.addMark(mark);
        return ResponseEntity.created(URI.create("/api/v1/marks/" + saved.getStudentId())).body(saved);
    }
    @GetMapping
    public ResponseEntity<List<StudentMark>> getAllMarks() { return ResponseEntity.ok(service.getAllMarks()); }
    @GetMapping("/{studentId}")
    public ResponseEntity<StudentMark> getMark(@PathVariable Integer studentId) { return ResponseEntity.ok(service.getMarkById(studentId)); }
    @PutMapping("/{studentId}")
    public ResponseEntity<StudentMark> updateMark(@PathVariable Integer studentId, @Valid @RequestBody StudentMark mark) {
        return ResponseEntity.ok(service.updateMark(studentId, mark));
    }
    @DeleteMapping("/{studentId}")
    public ResponseEntity<Void> deleteMark(@PathVariable Integer studentId) {
        service.deleteMark(studentId);
        return ResponseEntity.noContent().build();
    }
    @GetMapping("/reports/threshold")
    public ResponseEntity<List<StudentMark>> threshold(@RequestParam Integer minMarks) {
        return ResponseEntity.ok(service.getByThreshold(minMarks));
    }
    @GetMapping("/reports/subject")
    public ResponseEntity<List<StudentMark>> subject(@RequestParam String subject) {
        return ResponseEntity.ok(service.getBySubject(subject));
    }
    @GetMapping("/reports/top")
    public ResponseEntity<List<StudentMark>> top(@RequestParam Integer limit) {
        return ResponseEntity.ok(service.getTopScorers(limit));
    }
}
