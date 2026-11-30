package com.studentmarks.service;

import java.util.List;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.studentmarks.entity.StudentMark;
import com.studentmarks.repository.MarkRepository;

@Service
@Transactional
public class MarkServiceImpl implements MarkService {
    private final MarkRepository repository;
    public MarkServiceImpl(MarkRepository repository) { this.repository = repository; }

    public StudentMark addMark(StudentMark mark) {
        mark.setStudentId(null);
        return repository.save(mark);
    }
    @Transactional(readOnly = true)
    public List<StudentMark> getAllMarks() { return repository.findAll(); }
    @Transactional(readOnly = true)
    public StudentMark getMarkById(Integer id) {
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("No student mark found with ID: " + id));
    }
    public StudentMark updateMark(Integer id, StudentMark input) {
        StudentMark existing = getMarkById(id);
        existing.setStudentName(input.getStudentName());
        existing.setSubject(input.getSubject());
        existing.setMarks(input.getMarks());
        existing.setExamDate(input.getExamDate());
        return repository.save(existing);
    }
    public void deleteMark(Integer id) {
        StudentMark existing = getMarkById(id);
        repository.delete(existing);
    }
    @Transactional(readOnly = true)
    public List<StudentMark> getByThreshold(Integer minMarks) {
        if (minMarks == null || minMarks < 0 || minMarks > 100) throw new IllegalArgumentException("minMarks must be between 0 and 100");
        return repository.findByMarksGreaterThanEqual(minMarks);
    }
    @Transactional(readOnly = true)
    public List<StudentMark> getBySubject(String subject) {
        if (subject == null || subject.isBlank()) throw new IllegalArgumentException("Subject cannot be blank");
        return repository.findBySubjectIgnoreCase(subject.trim());
    }
    @Transactional(readOnly = true)
    public List<StudentMark> getTopScorers(Integer limit) {
        if (limit == null || limit < 1 || limit > 100) throw new IllegalArgumentException("limit must be between 1 and 100");
        return repository.findTopNByOrderByMarksDesc(PageRequest.of(0, limit));
    }
}
