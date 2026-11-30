package com.studentmarks.repository;

import java.util.List;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import com.studentmarks.entity.StudentMark;

public interface MarkRepository extends JpaRepository<StudentMark, Integer> {
    List<StudentMark> findByMarksGreaterThanEqual(Integer minMarks);
    List<StudentMark> findBySubjectIgnoreCase(String subject);

    // Pageable supplies the requested N limit. @Query keeps the requested method
    // signature while avoiding Spring Data interpreting the letter N as a number.
    @Query("select m from StudentMark m order by m.marks desc")
    List<StudentMark> findTopNByOrderByMarksDesc(Pageable pageable);
}
