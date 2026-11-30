package com.studentmarks.service;

import java.util.List;
import com.studentmarks.entity.StudentMark;

public interface MarkService {
    StudentMark addMark(StudentMark mark);
    List<StudentMark> getAllMarks();
    StudentMark getMarkById(Integer id);
    StudentMark updateMark(Integer id, StudentMark mark);
    void deleteMark(Integer id);
    List<StudentMark> getByThreshold(Integer minMarks);
    List<StudentMark> getBySubject(String subject);
    List<StudentMark> getTopScorers(Integer limit);
}
