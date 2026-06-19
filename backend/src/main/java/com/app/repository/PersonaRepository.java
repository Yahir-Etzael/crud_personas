package com.app.repository;

import com.app.entity.Persona;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PersonaRepository extends JpaRepository<Persona, Long> {

    boolean existsByCurp(String curp);

    boolean existsByRfc(String rfc);

    boolean existsByCurpAndIdNot(String curp, Long id);

    boolean existsByRfcAndIdNot(String rfc, Long id);
}
