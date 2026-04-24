package com.timeforge.repository;

import com.timeforge.entity.TimeLog;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TimeLogRepository extends JpaRepository<TimeLog, Long> {
    List<TimeLog> findByTaskId(Long taskId);
    List<TimeLog> findByTaskIdIn(List<Long> taskIds);
}
