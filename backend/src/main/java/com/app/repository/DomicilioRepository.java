package com.app.repository;

import com.app.entity.Domicilio;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DomicilioRepository extends JpaRepository<Domicilio, Long> {

    List<Domicilio> findByPersonaIdOrderByIdAsc(Long personaId);
}
